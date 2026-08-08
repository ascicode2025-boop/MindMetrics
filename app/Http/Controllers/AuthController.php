<?php

namespace App\Http\Controllers;

use App\Mail\OtpMail;
use App\Models\OtpCode;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    /**
     * Register peserta baru, kirim OTP ke email.
     */
    public function register(Request $request): JsonResponse
    {
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
            'g-recaptcha-response' => ['required', function ($attribute, $value, $fail) {
                $response = Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
                    'secret'   => env('RECAPTCHA_SECRET_KEY'),
                    'response' => $value,
                ]);

                if (!$response->json('success')) {
                    $fail('Validasi reCAPTCHA gagal. Harap centang kembali "I\'m not a robot".');
                }
            }],
        ], [
            'name.required'      => 'Nama wajib diisi.',
            'email.required'     => 'Email wajib diisi.',
            'email.email'        => 'Format email tidak valid.',
            'email.unique'       => 'Email sudah terdaftar.',
            'password.required'  => 'Kata sandi wajib diisi.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
            'password.min'       => 'Kata sandi minimal 8 karakter.',
            'g-recaptcha-response.required' => 'Harap selesaikan reCAPTCHA terlebih dahulu.',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => $request->password,
            'role'     => 'peserta',
        ]);

        $this->generateAndSendOtp($user, 'email_verification');

        return response()->json([
            'message' => 'Registrasi berhasil! Silahkan cek email untuk kode OTP.',
            'user'    => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
            ],
        ], 201);
    }

    /**
     * Verifikasi OTP (email verification atau password reset).
     */
    public function verifyOtp(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'code'  => 'required|string|size:6',
            'type'  => 'required|in:email_verification,password_reset',
        ]);

        $key = 'verify_otp:' . $request->ip() . ':' . $request->email;
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);
            return response()->json([
                'message' => "Terlalu banyak percobaan gagal. Silakan coba lagi dalam {$seconds} detik."
            ], 429);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'Email tidak ditemukan.'], 404);
        }

        $otp = OtpCode::where('user_id', $user->id)
            ->where('code', $request->code)
            ->where('type', $request->type)
            ->whereNull('used_at')
            ->latest()
            ->first();

        if (!$otp || !$otp->isValid()) {
            RateLimiter::hit($key, 300); // Blokir 5 menit jika gagal 5x berturut-turut
            return response()->json(['message' => 'Kode OTP tidak valid atau sudah kedaluwarsa.'], 422);
        }

        RateLimiter::clear($key);

        $otp->markUsed();

        if ($request->type === 'email_verification') {
            $user->email_verified_at = now();
            $user->save();

            $token = $user->createToken('auth-token')->plainTextToken;

            return response()->json([
                'message' => 'Email berhasil diverifikasi!',
                'token'   => $token,
                'user'    => [
                    'id'    => $user->id,
                    'name'  => $user->name,
                    'email' => $user->email,
                    'role'  => $user->role,
                ],
            ]);
        }

        // password_reset — return reset token
        $resetToken = $user->createToken('password-reset', ['password-reset'], now()->addMinutes(15))->plainTextToken;

        return response()->json([
            'message'     => 'Kode OTP valid. Silahkan reset password.',
            'reset_token' => $resetToken,
        ]);
    }

    /**
     * Kirim ulang OTP.
     */
    public function resendOtp(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'type'  => 'required|in:email_verification,password_reset',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'Email tidak ditemukan.'], 404);
        }

        // Rate limit: max 1 OTP per 60 detik
        $lastOtp = OtpCode::where('user_id', $user->id)
            ->where('type', $request->type)
            ->latest()
            ->first();

        if ($lastOtp && $lastOtp->created_at->diffInSeconds(now()) < 60) {
            $remaining = 60 - $lastOtp->created_at->diffInSeconds(now());
            return response()->json([
                'message'   => "Tunggu {$remaining} detik sebelum mengirim ulang.",
                'remaining' => (int) $remaining,
            ], 429);
        }

        $this->generateAndSendOtp($user, $request->type);

        return response()->json([
            'message' => 'Kode OTP baru telah dikirim ke email.',
        ]);
    }

    /**
     * Login.
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ], [
            'email.required'    => 'Email wajib diisi.',
            'password.required' => 'Kata sandi wajib diisi.',
        ]);

        $key = 'login:' . $request->ip() . ':' . $request->email;
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);
            return response()->json([
                'message' => "Terlalu banyak percobaan gagal. Silakan coba lagi dalam {$seconds} detik.",
                'remaining' => $seconds
            ], 429);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            RateLimiter::hit($key, 60); // Blokir 1 menit jika gagal 5x
            return response()->json([
                'message' => 'Email atau kata sandi salah.',
            ], 401);
        }

        RateLimiter::clear($key);

        if (is_null($user->email_verified_at) && $user->role === 'peserta') {
            // Kirim ulang OTP otomatis
            $this->generateAndSendOtp($user, 'email_verification');

            return response()->json([
                'message'           => 'Email belum diverifikasi. Kode OTP baru telah dikirim.',
                'requires_verification' => true,
                'email'             => $user->email,
            ], 403);
        }

        // Revoke token lama
        $user->tokens()->delete();

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil!',
            'token'   => $token,
            'user'    => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
            ],
        ]);
    }

    /**
     * Lupa password — kirim OTP reset.
     */
    public function forgotPassword(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
        ], [
            'email.required' => 'Email wajib diisi.',
        ]);

        $key = 'forgot_password:' . $request->ip() . ':' . $request->email;
        if (RateLimiter::tooManyAttempts($key, 1)) {
            $seconds = RateLimiter::availableIn($key);
            return response()->json([
                'message' => "Harap tunggu {$seconds} detik sebelum meminta kode baru."
            ], 429);
        }
        RateLimiter::hit($key, 60);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            // Untuk keamanan, tetap return success
            return response()->json([
                'message' => 'Jika email terdaftar, kode OTP akan dikirim.',
            ]);
        }

        $this->generateAndSendOtp($user, 'password_reset');

        return response()->json([
            'message' => 'Jika email terdaftar, kode OTP akan dikirim.',
        ]);
    }

    /**
     * Reset password dengan token.
     */
    public function resetPassword(Request $request): JsonResponse
    {
        $request->validate([
            'password' => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
        ], [
            'password.required'  => 'Kata sandi baru wajib diisi.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
            'password.min'       => 'Kata sandi minimal 8 karakter.',
        ]);

        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'Token tidak valid.'], 401);
        }

        // Cek apakah token punya ability password-reset
        if (!$user->currentAccessToken()->can('password-reset')) {
            return response()->json(['message' => 'Token tidak memiliki izin reset password.'], 403);
        }

        $user->password = $request->password;
        $user->save();

        // Revoke semua token
        $user->tokens()->delete();

        return response()->json([
            'message' => 'Password berhasil direset! Silahkan login kembali.',
        ]);
    }

    /**
     * Logout.
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout berhasil.',
        ]);
    }

    /**
     * Get current user info.
     */
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'user' => [
                'id'                => $user->id,
                'name'              => $user->name,
                'email'             => $user->email,
                'role'              => $user->role,
                'email_verified_at' => $user->email_verified_at,
            ],
        ]);
    }

    /**
     * Generate OTP 6 digit, simpan, kirim email.
     */
    private function generateAndSendOtp(User $user, string $type): void
    {
        // Invalidasi OTP lama yang masih aktif
        OtpCode::where('user_id', $user->id)
            ->where('type', $type)
            ->whereNull('used_at')
            ->update(['used_at' => now()]);

        $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        OtpCode::create([
            'user_id'    => $user->id,
            'code'       => $code,
            'type'       => $type,
            'expires_at' => now()->addMinutes(10),
        ]);

        Mail::to($user->email)->send(new OtpMail($code, $user->name, $type));
    }
}
