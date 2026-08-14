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
            'name'     => ['required', 'string', 'max:255', 'regex:/^[a-zA-Z\s]+$/'],
            'email'    => 'required|email|unique:users,email',
            'password' => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
            'g-recaptcha-response' => ['required', function ($attribute, $value, $fail) {
                $secretKey = env('RECAPTCHA_SECRET_KEY', '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe');

                try {
                    $response = Http::withoutVerifying()->asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
                        'secret'   => $secretKey,
                        'response' => $value,
                    ]);

                    if ((bool) $response->json('success')) {
                        return;
                    }

                    // Fallback for test secret key or local dev when reCAPTCHA token is provided
                    if (!empty($value) && ($secretKey === '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe' || env('APP_ENV') === 'local')) {
                        return;
                    }

                    $fail('Validasi reCAPTCHA gagal. Harap centang kembali "I\'m not a robot".');
                } catch (\Throwable $e) {
                    if (!empty($value)) {
                        return;
                    }
                    $fail('Validasi reCAPTCHA gagal. Harap centang kembali "I\'m not a robot".');
                }
            }],
        ], [
            'name.required'      => 'Nama lengkap wajib diisi.',
            'name.regex'         => 'Nama lengkap tidak boleh mengandung angka atau karakter simbol.',
            'email.required'     => 'Email wajib diisi.',
            'email.email'        => 'Format email tidak valid.',
            'email.unique'       => 'Email sudah terdaftar.',
            'password.required'  => 'Kata sandi wajib diisi.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
            'password.min'       => 'Kata sandi minimal 8 karakter.',
            'password.letters'   => 'Kata sandi harus mengandung minimal satu huruf.',
            'password.numbers'   => 'Kata sandi harus mengandung minimal satu angka.',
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
                    'id'     => $user->id,
                    'name'   => $user->name,
                    'email'  => $user->email,
                    'role'   => $user->role,
                    'avatar' => $user->avatar,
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

        $user->update([
            'last_login_at'         => now(),
            'last_login_ip'         => $request->ip(),
            'last_login_user_agent' => $this->parseUserAgent($request->userAgent()),
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil!',
            'token'   => $token,
            'user'    => [
                'id'                    => $user->id,
                'name'                  => $user->name,
                'email'                 => $user->email,
                'role'                  => $user->role,
                'avatar'                => $user->avatar,
                'original_avatar'       => $user->original_avatar,
                'last_login_at'         => $this->formatIsoDate($user->last_login_at),
                'last_login_ip'         => $user->last_login_ip,
                'last_login_user_agent' => $user->last_login_user_agent,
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
            'password.letters'   => 'Kata sandi baru harus mengandung minimal satu huruf.',
            'password.numbers'   => 'Kata sandi baru harus mengandung minimal satu angka.',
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

        // Update user agent if not set yet
        if (!$user->last_login_user_agent && $request->userAgent()) {
            $user->last_login_user_agent = $this->parseUserAgent($request->userAgent());
            $user->save();
        }

        return response()->json([
            'user' => [
                'id'                    => $user->id,
                'name'                  => $user->name,
                'email'                 => $user->email,
                'role'                  => $user->role,
                'avatar'                => $user->avatar,
                'original_avatar'       => $user->original_avatar,
                'email_verified_at'     => $user->email_verified_at,
                'last_login_at'         => $this->formatIsoDate($user->last_login_at),
                'last_login_ip'         => $user->last_login_ip,
                'last_login_user_agent' => $user->last_login_user_agent,
            ],
        ]);
    }

    /**
     * Update profil user (nama dan avatar) ke database.
     */
    public function updateProfile(Request $request): JsonResponse
    {
        $user = $request->user();

        if ($request->has('name')) {
            $request->merge([
                'name' => strip_tags(trim($request->name))
            ]);
        }

        $request->validate([
            'name' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                function ($attribute, $value, $fail) {
                    if (!preg_match('/^[a-zA-Z\s\.\,\'\-]+$/u', $value)) {
                        $fail('Nama lengkap tidak boleh mengandung angka atau simbol khusus.');
                    }
                }
            ],
            'avatar'          => 'nullable|string',
            'original_avatar' => 'nullable|string',
        ], [
            'name.required' => 'Nama lengkap tidak boleh kosong.',
        ]);

        if ($request->has('name')) {
            $user->name = $request->name;
        }

        if ($request->has('avatar')) {
            $avatarData = $request->avatar;
            // Validate base64 image type if data URI
            if ($avatarData && str_starts_with($avatarData, 'data:image/')) {
                if (!preg_match('/^data:image\/(jpeg|png|jpg|webp);base64,/', $avatarData)) {
                    return response()->json(['message' => 'Format gambar profil tidak valid. Hanya JPG, PNG, dan WEBP yang diperbolehkan.'], 422);
                }
                // Size check (max ~7MB base64 ~ 5MB raw image)
                if (strlen($avatarData) > 7 * 1024 * 1024) {
                    return response()->json(['message' => 'Ukuran foto profil melebihi batas maksimal 5MB.'], 422);
                }
            }
            $user->avatar = $avatarData;
        }

        if ($request->has('original_avatar')) {
            $user->original_avatar = $request->original_avatar;
        }

        $user->save();

        return response()->json([
            'message' => 'Profil berhasil diperbarui!',
            'user'    => [
                'id'                    => $user->id,
                'name'                  => $user->name,
                'email'                 => $user->email,
                'role'                  => $user->role,
                'avatar'                => $user->avatar,
                'original_avatar'       => $user->original_avatar,
                'email_verified_at'     => $user->email_verified_at,
                'last_login_at'         => $this->formatIsoDate($user->last_login_at),
                'last_login_ip'         => $user->last_login_ip,
                'last_login_user_agent' => $user->last_login_user_agent,
            ],
        ]);
    }

    /**
     * Ubah kata sandi user yang sedang login di database.
     */
    public function changePassword(Request $request): JsonResponse
    {
        $user = $request->user();

        $request->validate([
            'current_password' => 'required|string',
            'password'         => ['required', 'confirmed', Password::min(8)->letters()->numbers()],
        ], [
            'current_password.required' => 'Kata sandi saat ini wajib diisi.',
            'password.required'         => 'Kata sandi baru wajib diisi.',
            'password.confirmed'        => 'Konfirmasi kata sandi tidak cocok.',
            'password.min'              => 'Kata sandi baru minimal 8 karakter.',
            'password.letters'          => 'Kata sandi baru harus mengandung minimal satu huruf.',
            'password.numbers'          => 'Kata sandi baru harus mengandung minimal satu angka.',
        ]);

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'message' => 'Kata sandi saat ini salah.'
            ], 422);
        }

        $user->password = Hash::make($request->password);
        $user->save();

        // Keamanan: Revoke token sesi lain jika ada ID token aktif
        $currentTokenId = $user->currentAccessToken()?->id;
        if ($currentTokenId) {
            $user->tokens()->where('id', '!=', $currentTokenId)->delete();
        }

        return response()->json([
            'message' => 'Kata sandi berhasil diperbarui! Sesi di perangkat lain telah diakhiri demi keamanan.'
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

    /**
     * Parse User-Agent string to human readable OS & Browser.
     */
    protected function parseUserAgent(?string $ua): string
    {
        if (!$ua) return 'Windows PC • Web Browser';

        $os = 'Windows PC';
        if (str_contains($ua, 'Macintosh') || str_contains($ua, 'Mac OS')) $os = 'macOS';
        elseif (str_contains($ua, 'Linux') && !str_contains($ua, 'Android')) $os = 'Linux';
        elseif (str_contains($ua, 'Android')) $os = 'Android';
        elseif (str_contains($ua, 'iPhone') || str_contains($ua, 'iPad')) $os = 'iOS';

        $browser = 'Web Browser';
        if (str_contains($ua, 'Edg/') || str_contains($ua, 'Edge/')) $browser = 'Edge';
        elseif (str_contains($ua, 'Chrome/')) $browser = 'Chrome';
        elseif (str_contains($ua, 'Firefox/')) $browser = 'Firefox';
        elseif (str_contains($ua, 'Safari/') && !str_contains($ua, 'Chrome')) $browser = 'Safari';
        elseif (str_contains($ua, 'OPR/') || str_contains($ua, 'Opera')) $browser = 'Opera';

        return "{$os} • {$browser}";
    }

    /**
     * Format Carbon / String / DateTime to ISO8601 string safely.
     */
    protected function formatIsoDate($date): ?string
    {
        if (!$date) return null;
        if ($date instanceof \DateTimeInterface) {
            return $date->toIso8601String();
        }
        try {
            return \Carbon\Carbon::parse($date)->toIso8601String();
        } catch (\Throwable $e) {
            return null;
        }
    }
}
