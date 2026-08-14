<?php

namespace Tests\Feature;

use App\Models\DiscResult;
use App\Models\User;
use App\Services\GeminiAnalysisService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DiscResultControllerTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private string $token;

    protected function setUp(): void
    {
        parent::setUp();

        $this->user = User::create([
            'name' => 'John Peserta',
            'email' => 'peserta@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $this->user->email_verified_at = now();
        $this->user->save();

        $this->token = $this->user->createToken('auth-token')->plainTextToken;

        // Mock AI Service globally for controller tests to prevent API calls
        $this->mock(GeminiAnalysisService::class, function ($mock) {
            $mock->shouldReceive('analyze')->andReturn([
                'about' => 'AI about text generated',
                'communication' => 'AI communication text generated',
                'strengths' => [
                    ['title' => 'Strength A', 'desc' => 'Desc A']
                ],
                'watchouts' => ['Watchout A']
            ]);
        });
    }

    public function test_peserta_can_submit_disc_answers(): void
    {
        // Assemble mock answers for 24 questions (simulating choosing D options mostly)
        $questions = \App\Services\DiscScoringService::getQuestions();
        $answers = [];
        foreach ($questions as $q) {
            $mostId = $q['options'][0]['id']; // just pick first option
            $leastId = $q['options'][1]['id']; // pick second option
            $answers[$q['id']] = [
                'most' => $mostId,
                'least' => $leastId,
            ];
        }

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->postJson('/api/disc/submit', [
                             'answers' => $answers
                         ]);

        $response->assertStatus(200)
                 ->assertJsonStructure(['message', 'result']);

        $this->assertDatabaseHas('disc_results', [
            'user_id' => $this->user->id,
        ]);
    }

    public function test_peserta_can_get_latest_disc_result(): void
    {
        DiscResult::create([
            'user_id' => $this->user->id,
            'answers' => ['1' => ['most' => '1a', 'least' => '1b']],
            'score_d' => 1, 'score_i' => 0, 'score_s' => 0, 'score_c' => 0,
            'percent_d' => 100, 'percent_i' => 0, 'percent_s' => 0, 'percent_c' => 0,
            'dominant_profile' => 'D',
            'profile_name' => 'THE DRIVER',
            'ai_about' => 'About test',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->getJson('/api/disc/result');

        $response->assertStatus(200)
                 ->assertJsonStructure(['result' => ['dominant_profile', 'profile_name', 'ai_about']]);
    }

    public function test_peserta_can_get_disc_history(): void
    {
        DiscResult::create([
            'user_id' => $this->user->id,
            'answers' => ['1' => ['most' => '1a', 'least' => '1b']],
            'score_d' => 1, 'score_i' => 0, 'score_s' => 0, 'score_c' => 0,
            'percent_d' => 100, 'percent_i' => 0, 'percent_s' => 0, 'percent_c' => 0,
            'dominant_profile' => 'D',
            'profile_name' => 'THE DRIVER',
            'ai_about' => 'About test',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->getJson('/api/disc/history');

        $response->assertStatus(200)
                 ->assertJsonStructure(['history']);
    }

    public function test_compatibility_scoring(): void
    {
        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->postJson('/api/disc/compatibility', [
                             'my_code' => 'D',
                             'target_code' => 'I',
                         ]);

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'my_code' => 'D',
                     'target_code' => 'I',
                     'score' => 92,
                 ]);
    }
}
