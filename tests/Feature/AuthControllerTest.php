<?php

namespace Tests\Feature;

use App\Mail\OtpMail;
use App\Models\OtpCode;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
    }

    private function createUser(array $overrides = []): User
    {
        $userData = array_merge([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => 'Password123',
            'role' => 'peserta',
        ], $overrides);

        $verified = isset($userData['email_verified_at']) ? $userData['email_verified_at'] : null;
        unset($userData['email_verified_at']);

        $user = User::create($userData);

        if ($verified) {
            $user->email_verified_at = $verified;
            $user->save();
        }

        return $user;
    }

    public function test_user_can_register_successfully_with_otp_sent(): void
    {
        Http::fake([
            'https://www.google.com/recaptcha/api/siteverify' => Http::response(['success' => true], 200),
        ]);

        $response = $this->postJson('/api/register', [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => 'Password123',
            'password_confirmation' => 'Password123',
            'g-recaptcha-response' => 'fake-recaptcha-token',
        ]);

        $response->assertStatus(201)
                 ->assertJsonStructure(['message', 'user' => ['id', 'name', 'email']]);

        $this->assertDatabaseHas('users', [
            'email' => 'john@example.com',
            'role' => 'peserta',
        ]);

        $user = User::where('email', 'john@example.com')->first();
        $this->assertDatabaseHas('otp_codes', [
            'user_id' => $user->id,
            'type' => 'email_verification',
        ]);

        Mail::assertSent(OtpMail::class, function ($mail) use ($user) {
            return $mail->hasTo($user->email);
        });
    }

    public function test_user_registration_fails_validation(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'John123', // contains numbers
            'email' => 'not-an-email',
            'password' => 'short',
            'password_confirmation' => 'mismatch',
        ]);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors(['name', 'email', 'password', 'g-recaptcha-response']);
    }

    public function test_user_can_verify_otp_for_email_verification(): void
    {
        $user = $this->createUser([
            'email_verified_at' => null,
        ]);

        $otp = OtpCode::create([
            'user_id' => $user->id,
            'code' => '123456',
            'type' => 'email_verification',
            'expires_at' => now()->addMinutes(10),
        ]);

        $response = $this->postJson('/api/verify-otp', [
            'email' => 'john@example.com',
            'code' => '123456',
            'type' => 'email_verification',
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure(['message', 'token', 'user']);

        $user->refresh();
        $this->assertNotNull($user->email_verified_at);
    }

    public function test_otp_verification_fails_with_invalid_code(): void
    {
        $user = $this->createUser([
            'email_verified_at' => null,
        ]);

        OtpCode::create([
            'user_id' => $user->id,
            'code' => '123456',
            'type' => 'email_verification',
            'expires_at' => now()->addMinutes(10),
        ]);

        $response = $this->postJson('/api/verify-otp', [
            'email' => 'john@example.com',
            'code' => '000000', // incorrect code
            'type' => 'email_verification',
        ]);

        $response->assertStatus(422)
                 ->assertJsonFragment(['message' => 'Kode OTP tidak valid atau sudah kedaluwarsa.']);
    }

    public function test_user_login_fails_if_email_unverified(): void
    {
        $user = $this->createUser([
            'email_verified_at' => null,
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'Password123',
        ]);

        // Should return 403 and ask for email verification
        $response->assertStatus(403)
                 ->assertJsonFragment(['requires_verification' => true]);

        Mail::assertSent(OtpMail::class);
    }

    public function test_user_can_login_successfully_when_verified(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'Password123',
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure(['message', 'token', 'user']);
    }

    public function test_login_invalid_credentials(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'WrongPassword',
        ]);

        $response->assertStatus(401)
                 ->assertJsonFragment(['message' => 'Email atau kata sandi salah.']);
    }

    public function test_forgot_password_sends_otp(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $response = $this->postJson('/api/forgot-password', [
            'email' => 'john@example.com',
        ]);

        $response->assertStatus(200);
        Mail::assertSent(OtpMail::class);
    }

    public function test_reset_password_with_token(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $token = $user->createToken('password-reset', ['password-reset'], now()->addMinutes(15))->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
                         ->postJson('/api/reset-password', [
                             'password' => 'NewPassword123',
                             'password_confirmation' => 'NewPassword123',
                         ]);

        $response->assertStatus(200)
                 ->assertJsonFragment(['message' => 'Password berhasil direset! Silahkan login kembali.']);

        $this->assertTrue(Hash::check('NewPassword123', $user->refresh()->password));
    }

    public function test_user_can_logout(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
                         ->postJson('/api/logout');

        $response->assertStatus(200)
                 ->assertJsonFragment(['message' => 'Logout berhasil.']);

        $this->assertCount(0, $user->tokens);
    }

    public function test_user_can_get_profile_and_update_profile(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        // Get me
        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
                         ->getJson('/api/me');

        $response->assertStatus(200)
                 ->assertJsonStructure(['user' => ['id', 'name', 'email']]);

        // Update profile
        $updateResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
                               ->postJson('/api/profile', [
                                   'name' => 'John Updated',
                               ]);

        $updateResponse->assertStatus(200)
                       ->assertJsonPath('user.name', 'John Updated');
    }

    public function test_user_can_change_password(): void
    {
        $user = $this->createUser([
            'email_verified_at' => now(),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
                         ->postJson('/api/change-password', [
                             'current_password' => 'Password123',
                             'password' => 'NewPassword123',
                             'password_confirmation' => 'NewPassword123',
                         ]);

        $response->assertStatus(200);
        $this->assertTrue(Hash::check('NewPassword123', $user->refresh()->password));
    }
}
