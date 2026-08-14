<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Facades\Socialite;
use Tests\TestCase;

class SocialAuthControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_google_redirect(): void
    {
        $provider = $this->createMock(\Laravel\Socialite\Two\GoogleProvider::class);
        $provider->method('stateless')->willReturnSelf();
        $provider->method('redirect')->willReturn(redirect('https://accounts.google.com/o/oauth2/auth'));

        Socialite::shouldReceive('driver')
            ->once()
            ->with('google')
            ->andReturn($provider);

        $response = $this->get('/auth/google/redirect');
        $response->assertRedirect('https://accounts.google.com/o/oauth2/auth');
    }

    public function test_google_callback_registers_or_logs_in_existing_user(): void
    {
        $user = User::create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ]);
        $user->email_verified_at = now();
        $user->save();

        $googleUser = $this->createMock(\Laravel\Socialite\Two\User::class);
        $googleUser->method('getId')->willReturn('1234567890');
        $googleUser->method('getEmail')->willReturn('john@example.com');

        $provider = $this->createMock(\Laravel\Socialite\Two\GoogleProvider::class);
        $provider->method('stateless')->willReturnSelf();
        $provider->method('user')->willReturn($googleUser);

        Socialite::shouldReceive('driver')
            ->once()
            ->with('google')
            ->andReturn($provider);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirectContains('/peserta/dashboard?token=');
        $this->assertDatabaseHas('users', [
            'email' => 'john@example.com',
            'google_id' => '1234567890',
        ]);
    }

    public function test_google_callback_redirects_to_register_if_user_not_found(): void
    {
        $googleUser = $this->createMock(\Laravel\Socialite\Two\User::class);
        $googleUser->method('getId')->willReturn('1234567890');
        $googleUser->method('getEmail')->willReturn('nonexistent@example.com');

        $provider = $this->createMock(\Laravel\Socialite\Two\GoogleProvider::class);
        $provider->method('stateless')->willReturnSelf();
        $provider->method('user')->willReturn($googleUser);

        Socialite::shouldReceive('driver')
            ->once()
            ->with('google')
            ->andReturn($provider);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirect('/register?error=not_registered');
    }
}
