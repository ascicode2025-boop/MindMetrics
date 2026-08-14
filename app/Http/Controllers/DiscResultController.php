<?php

namespace App\Http\Controllers;

use App\Models\DiscResult;
use App\Models\User;
use App\Services\DiscScoringService;
use App\Services\GeminiAnalysisService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class DiscResultController extends Controller
{
    public function __construct(
        private readonly DiscScoringService   $scoringService,
        private readonly GeminiAnalysisService $geminiService
    ) {}

    /**
     * POST /api/disc/submit
     * Receive answers, score, call AI, persist, and return the full result.
     */
    public function submit(Request $request): JsonResponse
    {
        @set_time_limit(120);
        $user    = Auth::user();
        $answers = $request->input('answers');

        if (!is_array($answers) || empty($answers)) {
            return response()->json(['message' => 'Jawaban tidak boleh kosong.'], 422);
        }

        // --- 1. Scoring ---
        $questions   = DiscScoringService::getQuestions();
        $scoreResult = $this->scoringService->calculate($answers, $questions);

        // --- 2. AI Analysis (with safety catch) ---
        $aiContent = null;
        try {
            $aiContent = $this->geminiService->analyze($scoreResult);
        } catch (\Throwable $e) {
            Log::warning('Submit AI analysis failed, using fallback: ' . $e->getMessage());
            $aiContent = $scoreResult['fallback'] ?? [];
        }

        // --- 3. Persist ---
        $discResult = DiscResult::create([
            'user_id'          => $user->id,
            'answers'          => $answers,
            'score_d'          => $scoreResult['score_d'],
            'score_i'          => $scoreResult['score_i'],
            'score_s'          => $scoreResult['score_s'],
            'score_c'          => $scoreResult['score_c'],
            'percent_d'        => $scoreResult['percent_d'],
            'percent_i'        => $scoreResult['percent_i'],
            'percent_s'        => $scoreResult['percent_s'],
            'percent_c'        => $scoreResult['percent_c'],
            'dominant_profile' => $scoreResult['dominant_profile'],
            'profile_name'     => $scoreResult['profile_name'],
            'profile_tagline'  => $scoreResult['profile_tagline'],
            'profile_quote'    => $scoreResult['profile_quote'],
            'ai_about'         => $aiContent['about']         ?? null,
            'ai_communication' => $aiContent['communication'] ?? null,
            'ai_strengths'     => $aiContent['strengths']     ?? [],
            'ai_watchouts'     => $aiContent['watchouts']     ?? [],
        ]);

        return response()->json([
            'message' => 'Tes selesai! Hasil berhasil dianalisis.',
            'result'  => $this->formatResult($discResult),
        ]);
    }

    /**
     * GET /api/disc/result
     * Fetch the LATEST result for the authenticated user.
     */
    public function result(Request $request): JsonResponse
    {
        $user = Auth::user();

        $discResult = DiscResult::where('user_id', $user->id)
            ->latest()
            ->first();

        if (!$discResult) {
            return response()->json(['result' => null], 200);
        }

        return response()->json(['result' => $this->formatResult($discResult)]);
    }

    /**
     * GET /api/disc/history
     * Fetch all historical results for the authenticated user (newest first).
     */
    public function history(Request $request): JsonResponse
    {
        $user = Auth::user();

        $results = DiscResult::where('user_id', $user->id)
            ->latest()
            ->get()
            ->map(fn($r) => $this->formatResult($r));

        return response()->json(['history' => $results]);
    }

    // ─── Admin Endpoints ──────────────────────────────────────────────────────

    /**
     * GET /api/admin/stats
     * Real-time dashboard statistics for admin.
     */
    public function adminStats(Request $request): JsonResponse
    {
        $totalPeserta = User::where('role', 'peserta')->count();

        // Users who have at least one disc_result
        $completedCount = User::where('role', 'peserta')
            ->whereHas('discResults')
            ->count();

        $pendingCount = $totalPeserta - $completedCount;
        $percentage   = $totalPeserta > 0
            ? round(($completedCount / $totalPeserta) * 100)
            : 0;

        // DISC distribution: count how many LATEST results per dominant trait
        // Use distinct-per-user latest results
        $latestResultIds = DiscResult::selectRaw('MAX(id) as id')
            ->groupBy('user_id')
            ->pluck('id');

        $distribution = DiscResult::whereIn('id', $latestResultIds)
            ->selectRaw("
                SUM(CASE WHEN dominant_profile LIKE '%D%' THEN 1 ELSE 0 END) as d_count,
                SUM(CASE WHEN dominant_profile LIKE '%I%' THEN 1 ELSE 0 END) as i_count,
                SUM(CASE WHEN dominant_profile LIKE '%S%' THEN 1 ELSE 0 END) as s_count,
                SUM(CASE WHEN dominant_profile LIKE '%C%' THEN 1 ELSE 0 END) as c_count
            ")
            ->first();

        $discData = [
            'd' => (int)($distribution->d_count ?? 0),
            'i' => (int)($distribution->i_count ?? 0),
            's' => (int)($distribution->s_count ?? 0),
            'c' => (int)($distribution->c_count ?? 0),
        ];

        // Recent 5 participants (sorted by latest activity — either registration or test completion)
        $recentResults = DiscResult::with('user:id,name,email')
            ->latest()
            ->take(5)
            ->get()
            ->map(fn($r) => [
                'id'      => $r->user_id,
                'name'    => $r->user->name ?? '—',
                'email'   => $r->user->email ?? '—',
                'status'  => 'Selesai Tes',
                'profile' => str_split($r->dominant_profile),
                'date'    => $r->completed_at?->format('d/m/Y') ?? '—',
            ]);

        // Recent unfinished (registered but no test)
        $neverTested = User::where('role', 'peserta')
            ->whereDoesntHave('discResults')
            ->latest()
            ->take(3)
            ->get()
            ->map(fn($u) => [
                'id'      => $u->id,
                'name'    => $u->name,
                'email'   => $u->email,
                'status'  => 'Belum Tes',
                'profile' => [],
                'date'    => '-------',
            ]);

        // Merge and sort
        $recentParticipants = $recentResults->concat($neverTested)
            ->sortByDesc('id')
            ->take(5)
            ->values();

        return response()->json([
            'stats' => [
                'total'      => $totalPeserta,
                'completed'  => $completedCount,
                'pending'    => $pendingCount,
                'percentage' => $percentage,
            ],
            'disc_distribution'  => $discData,
            'recent_participants' => $recentParticipants,
        ]);
    }

    /**
     * GET /api/admin/participants
     * Full paginated participants list for admin.
     */
    public function adminParticipants(Request $request): JsonResponse
    {
        $search        = $request->query('search', '');
        $filterProfile = $request->query('profile', 'semua');
        $filterStatus  = $request->query('status', 'semua');
        $perPage       = 15;

        $query = User::where('role', 'peserta')
            ->with(['discResults' => fn($q) => $q->orderBy('created_at', 'asc')])
            ->when($search, fn($q) => $q->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            }));

        $users = $query->get()->map(function ($user) {
            $allResults   = $user->discResults;
            $testCount    = $allResults->count();
            $latestResult = $allResults->last();

            $formattedResults = $allResults->values()->map(function ($r, $index) {
                return [
                    'id'           => $r->id,
                    'test_number'  => 'Tes-' . str_pad($index + 1, 2, '0', STR_PAD_LEFT),
                    'profile'      => str_split($r->dominant_profile),
                    'profile_name' => $r->profile_name ?? null,
                    'date'         => $r->completed_at?->format('d/m/Y H:i') ?? '-------',
                    'percent_d'    => $r->percent_d ?? 0,
                    'percent_i'    => $r->percent_i ?? 0,
                    'percent_s'    => $r->percent_s ?? 0,
                    'percent_c'    => $r->percent_c ?? 0,
                ];
            })->toArray();

            return [
                'id'           => $user->id,
                'name'         => $user->name,
                'email'        => $user->email,
                'status'       => $latestResult ? 'Selesai Tes' : 'Belum Tes',
                'test_count'   => $testCount,
                'profile'      => $latestResult ? str_split($latestResult->dominant_profile) : [],
                'profile_name' => $latestResult?->profile_name ?? null,
                'date'         => $latestResult ? $latestResult->completed_at?->format('d/m/Y') : '-------',
                'result_id'    => $latestResult?->id,
                'percent_d'    => $latestResult?->percent_d ?? 0,
                'percent_i'    => $latestResult?->percent_i ?? 0,
                'percent_s'    => $latestResult?->percent_s ?? 0,
                'percent_c'    => $latestResult?->percent_c ?? 0,
                'all_results'  => $formattedResults,
            ];
        });

        // Apply filters in memory
        if ($filterProfile !== 'semua') {
            $users = $users->filter(fn($p) => in_array(strtoupper($filterProfile), $p['profile']));
        }
        if ($filterStatus !== 'semua') {
            $users = $users->filter(fn($p) => $p['status'] === $filterStatus);
        }

        return response()->json([
            'participants' => $users->values(),
            'total'        => $users->count(),
        ]);
    }

    /**
     * GET /api/admin/participant/{userId}/result
     * Get latest DISC result for a specific user (for admin PDF view).
     */
    public function adminParticipantResult(Request $request, int $userId): JsonResponse
    {
        $currentUser = Auth::user();
        if (!$currentUser || ($currentUser->role !== 'admin' && (int)$currentUser->id !== (int)$userId)) {
            return response()->json(['message' => 'Akses ditolak. Anda tidak memiliki izin untuk mengakses data ini.'], 403);
        }

        $user = User::findOrFail($userId);
        $resultId = $request->query('result_id');

        $query = DiscResult::where('user_id', $userId);
        if ($resultId) {
            $discResult = (clone $query)->where('id', $resultId)->first();
        } else {
            $discResult = (clone $query)->latest()->first();
        }

        if (!$discResult) {
            return response()->json(['result' => null, 'user' => ['name' => $user->name, 'email' => $user->email]]);
        }

        return response()->json([
            'result' => $this->formatResult($discResult),
            'user'   => ['name' => $user->name, 'email' => $user->email],
        ]);
    }

    // ─── Helper ──────────────────────────────────────────────────────────────

    private function formatResult(DiscResult $r): array
    {
        $fallback = DiscScoringService::getProfileFallback($r->dominant_profile);

        return [
            'id'               => $r->id,
            'user_id'          => $r->user_id,
            'dominant_profile' => $r->dominant_profile,
            'profile_name'     => $r->profile_name,
            'profile_tagline'  => $r->profile_tagline,
            'profile_quote'    => $r->profile_quote,
            'percent_d'        => (float)$r->percent_d,
            'percent_i'        => (float)$r->percent_i,
            'percent_s'        => (float)$r->percent_s,
            'percent_c'        => (float)$r->percent_c,
            'score_d'          => $r->score_d,
            'score_i'          => $r->score_i,
            'score_s'          => $r->score_s,
            'score_c'          => $r->score_c,
            'ai_about'         => !empty($r->ai_about) ? $r->ai_about : ($fallback['about'] ?? null),
            'ai_communication' => !empty($r->ai_communication) ? $r->ai_communication : ($fallback['communication'] ?? null),
            'ai_strengths'     => !empty($r->ai_strengths) ? $r->ai_strengths : ($fallback['strengths'] ?? []),
            'ai_watchouts'     => !empty($r->ai_watchouts) ? $r->ai_watchouts : ($fallback['watchouts'] ?? []),
            'completed_at'     => $r->completed_at?->format('d/m/Y'),
            'completed_at_full' => $r->completed_at?->format('d F Y'),
            'created_at'       => $r->created_at?->format('d/m/Y'),
        ];
    }

    /**
     * POST /api/disc/compatibility
     * Compute compatibility metrics between two DISC codes.
     */
    public function compatibility(Request $request): JsonResponse
    {
        $myCode     = strtoupper(substr($request->input('my_code', 'D'), 0, 1));
        $targetCode = strtoupper(substr($request->input('target_code', 'I'), 0, 1));

        $matrix = [
            'D' => ['D' => 75, 'I' => 92, 'S' => 80, 'C' => 85],
            'I' => ['D' => 92, 'I' => 88, 'S' => 95, 'C' => 72],
            'S' => ['D' => 80, 'I' => 95, 'S' => 90, 'C' => 93],
            'C' => ['D' => 85, 'I' => 72, 'S' => 93, 'C' => 89],
        ];

        $score = $matrix[$myCode][$targetCode] ?? 85;

        return response()->json([
            'my_code'     => $myCode,
            'target_code' => $targetCode,
            'score'       => $score,
        ]);
    }
}
