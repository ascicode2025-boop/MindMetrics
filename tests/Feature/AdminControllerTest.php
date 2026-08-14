<?php

namespace Tests\Feature;

use App\Models\DiscResult;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminControllerTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private string $token;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => 'Password123',
            'role' => 'admin',
        ]);
        $this->admin->email_verified_at = now();
        $this->admin->save();

        $this->token = $this->admin->createToken('auth-token')->plainTextToken;
    }

    public function test_admin_can_access_dashboard_stats(): void
    {
        // Setup some mock users and results
        $peserta = User::create([
            'name' => 'Peserta Satu',
            'email' => 'peserta1@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $peserta->email_verified_at = now();
        $peserta->save();

        DiscResult::create([
            'user_id' => $peserta->id,
            'answers' => ['1' => ['most' => '1a', 'least' => '1b']],
            'score_d' => 1, 'score_i' => 0, 'score_s' => 0, 'score_c' => 0,
            'percent_d' => 100, 'percent_i' => 0, 'percent_s' => 0, 'percent_c' => 0,
            'dominant_profile' => 'D',
            'profile_name' => 'THE DRIVER',
            'ai_about' => 'About test',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->getJson('/api/admin/stats');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'stats' => ['total', 'completed', 'pending', 'percentage'],
                     'disc_distribution',
                     'recent_participants',
                 ]);

        $this->assertEquals(1, $response->json('stats.total'));
        $this->assertEquals(1, $response->json('stats.completed'));
    }

    public function test_admin_can_view_participants_list(): void
    {
        $peserta = User::create([
            'name' => 'Peserta Satu',
            'email' => 'peserta1@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $peserta->email_verified_at = now();
        $peserta->save();

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->getJson('/api/admin/participants?status=semua&profile=semua');

        $response->assertStatus(200)
                 ->assertJsonStructure(['participants', 'total']);

        $this->assertEquals(1, $response->json('total'));
    }

    public function test_admin_can_view_specific_participant_result(): void
    {
        $peserta = User::create([
            'name' => 'Peserta Satu',
            'email' => 'peserta1@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $peserta->email_verified_at = now();
        $peserta->save();

        $result = DiscResult::create([
            'user_id' => $peserta->id,
            'answers' => ['1' => ['most' => '1a', 'least' => '1b']],
            'score_d' => 1, 'score_i' => 0, 'score_s' => 0, 'score_c' => 0,
            'percent_d' => 100, 'percent_i' => 0, 'percent_s' => 0, 'percent_c' => 0,
            'dominant_profile' => 'D',
            'profile_name' => 'THE DRIVER',
            'ai_about' => 'About test',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
                         ->getJson("/api/admin/participants/{$peserta->id}/result?result_id={$result->id}");

        $response->assertStatus(200)
                 ->assertJsonStructure(['result', 'user']);
    }
}
