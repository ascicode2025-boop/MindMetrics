<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GeminiAnalysisService
{
    private string $apiKey;
    private string $endpoint;

    public function __construct()
    {
        $this->apiKey   = env('GEMINI_API_KEY', '');
        $this->endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    }

    /**
     * Generate AI analysis for DISC profile.
     *
     * @param array $profileData  Scoring result from DiscScoringService
     * @return array  {about, communication, strengths, watchouts}
     */
    public function analyze(array $profileData): array
    {
        if (empty($this->apiKey)) {
            Log::info('GeminiAnalysisService: No API key, using fallback content.');
            return $profileData['fallback'];
        }

        $prompt = $this->buildPrompt($profileData);

        try {
            $response = Http::timeout(60)->post(
                $this->endpoint . '?key=' . $this->apiKey,
                [
                    'systemInstruction' => [
                        'parts' => [
                            ['text' => 'Kamu adalah Psikolog Industri dan Organisasi profesional senior yang ahli dalam metodologi asesmen kepribadian DISC. Tugasmu adalah memberikan analisis psikologis yang sangat akurat, terstruktur, berbasis data ilmiah DISC, dan relevan dengan pengembangan diri peserta. Gunakan Bahasa Indonesia yang empatik, profesional, dan menggunakan kata ganti "Kamu".']
                        ]
                    ],
                    'contents' => [
                        [
                            'parts' => [
                                ['text' => $prompt]
                            ]
                        ]
                    ],
                    'generationConfig' => [
                        'responseMimeType' => 'application/json',
                        'temperature'      => 0.35,
                        'maxOutputTokens'  => 2048,
                        'thinkingConfig'   => ['thinkingBudget' => 0],
                    ],
                ]
            );

            if (!$response->successful()) {
                Log::warning('Gemini API error: ' . $response->status() . ' - ' . $response->body());
                return $profileData['fallback'];
            }

            $body    = $response->json();
            $text    = $body['candidates'][0]['content']['parts'][0]['text'] ?? null;

            if (!$text) {
                Log::warning('Gemini API: Empty response text.');
                return $profileData['fallback'];
            }

            $parsed = json_decode($text, true);
            if (!$parsed || !isset($parsed['about'])) {
                Log::warning('Gemini API: Could not parse JSON response: ' . $text);
                return $profileData['fallback'];
            }

            // Validate and sanitize output
            return [
                'about'         => is_string($parsed['about'])         ? trim($parsed['about'])         : $profileData['fallback']['about'],
                'communication' => is_string($parsed['communication'])  ? trim($parsed['communication']) : $profileData['fallback']['communication'],
                'strengths'     => is_array($parsed['strengths'])       ? array_slice($parsed['strengths'], 0, 3)  : $profileData['fallback']['strengths'],
                'watchouts'     => is_array($parsed['watchouts'])       ? array_slice($parsed['watchouts'], 0, 3)   : $profileData['fallback']['watchouts'],
            ];

        } catch (\Throwable $e) {
            Log::error('GeminiAnalysisService exception: ' . $e->getMessage());
            return $profileData['fallback'];
        }
    }

    private function buildPrompt(array $profileData): string
    {
        $profile  = $profileData['dominant_profile'];
        $name     = $profileData['profile_name'];
        $tagline  = $profileData['profile_tagline'];
        $d        = $profileData['percent_d'];
        $i        = $profileData['percent_i'];
        $s        = $profileData['percent_s'];
        $c        = $profileData['percent_c'];

        return <<<PROMPT
Analisis Hasil Asesmen Kepribadian DISC:

Data Skor Peserta:
- Tipe Profil Utama: {$name} ({$profile})
- Tagline Karakater: {$tagline}
- Skor Distribusi Dimensi:
  * Dominance (D - Ketegasan & Hasil): {$d}%
  * Influence (I - Komunikasi & Antusiasme): {$i}%
  * Steadiness (S - Kesabaran & Kerjasama): {$s}%
  * Conscientiousness (C - Akurasi & Aturan): {$c}%

Instruksi Analisis Psikologis:
1. "about": Tuliskan narasi analisis 2 paragraf yang utuh dan personal (total 180-220 kata). 
   - Paragraf 1: Jelaskan kekuatan utama dari kombinasi skor D: {$d}%, I: {$i}%, S: {$s}%, C: {$c}% dalam menghadapi pekerjaan dan interaksi sosial.
   - Paragraf 2: Jelaskan bagaimana profil ini paling efektif berkontribusi dalam tim serta gaya kepemimpinan/kerjasamanya.
   - PENTING: Gunakan kata ganti "Kamu", jangan pernah gunakan "Anda". Jangan sebutkan nama profil secara kaku di dalam teks.

2. "communication": Tuliskan 1 paragraf (60-90 kata) yang menjelaskan gaya komunikasi khas profil ini saat menyampaikan ide, merespons konflik, dan berinteraksi.

3. "strengths": Berikan 3 poin kekuatan paling menonjol dari peserta. Setiap poin harus berupa objek:
   {"title": "Nama Kekuatan (2-3 kata)", "desc": "Penjelasan dampak positifnya (8-14 kata)"}

4. "watchouts": Berikan 3 poin "Hal yang Perlu Diperhatikan" (area pengembangan diri). Setiap poin berupa string kalimat yang konstruktif (maksimal 16 kata per kalimat).

Kembalikan HANYA JSON murni berstruktur berikut tanpa markdown atau karakter tambahan:
{
  "about": "string",
  "communication": "string",
  "strengths": [
    {"title": "string", "desc": "string"},
    {"title": "string", "desc": "string"},
    {"title": "string", "desc": "string"}
  ],
  "watchouts": [
    "string",
    "string",
    "string"
  ]
}
PROMPT;
    }
}
