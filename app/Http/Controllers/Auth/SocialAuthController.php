<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Facades\Socialite;

class SocialAuthController extends Controller
{
    /**
     * Redirect the user to the Google authentication page.
     */
    public function redirect()
    {
        /** @var \Laravel\Socialite\Two\GoogleProvider $driver */
        $driver = Socialite::driver('google');
        
        return $driver->stateless()->redirect();
    }

    /**
     * Obtain the user information from Google.
     */
    public function callback(Request $request)
    {
        try {
            /** @var \Laravel\Socialite\Two\GoogleProvider $driver */
            $driver = Socialite::driver('google');
            
            $googleUser = $driver->stateless()->user();
        } catch (\Exception $e) {
            Log::error('Google Login Error: ' . $e->getMessage());
            return redirect('/login?error=google_login_failed');
        }

        $user = User::where('email', $googleUser->getEmail())->first();

        if (!$user) {
            // User belum mempunyai akun, direct ke halaman registrasi
            return redirect('/register?error=not_registered');
        }

        if (empty($user->google_id)) {
            $user->google_id = $googleUser->getId();
            $user->save();
        }

        // Revoke token lama
        $user->tokens()->delete();

        $token = $user->createToken('auth-token')->plainTextToken;

        // Tentukan target dashboard berdasarkan role
        $target = ($user->role === 'admin') ? '/admin/dashboard' : '/peserta/dashboard';

        // Redirect ke frontend (React) dengan membawa token langsung ke target dashboard
        return redirect($target . '?token=' . urlencode($token));
    }
}
