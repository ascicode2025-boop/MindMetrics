<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MiddlewareAndSecurityTest extends TestCase
{
    use RefreshDatabase;

    private User $peserta;
    private User $admin;
    private string $pesertaToken;
    private string $adminToken;

    protected function setUp(): void
    {
        parent::setUp();

        $this->peserta = User::create([
            'name' => 'Peserta User',
            'email' => 'peserta@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $this->peserta->email_verified_at = now();
        $this->peserta->save();
        $this->pesertaToken = $this->peserta->createToken('auth-token')->plainTextToken;

        $this->admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => 'Password123',
            'role' => 'admin',
        ]);
        $this->admin->email_verified_at = now();
        $this->admin->save();
        $this->adminToken = $this->admin->createToken('auth-token')->plainTextToken;
    }

    public function test_peserta_blocked_from_accessing_admin_routes(): void
    {
        $response = $this->withHeader('Authorization', 'Bearer ' . $this->pesertaToken)
                         ->getJson('/api/admin/stats');

        $response->assertStatus(403)
                 ->assertJsonFragment(['message' => 'Akses ditolak. Anda tidak memiliki izin.']);
    }

    public function test_admin_blocked_from_accessing_peserta_routes(): void
    {
        $response = $this->withHeader('Authorization', 'Bearer ' . $this->adminToken)
                         ->getJson('/api/disc/result');

        $response->assertStatus(403)
                 ->assertJsonFragment(['message' => 'Akses ditolak. Anda tidak memiliki izin.']);
    }

    public function test_security_headers_are_attached_to_responses(): void
    {
        $response = $this->get('/');

        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-XSS-Protection', '1; mode=block');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    }
}
