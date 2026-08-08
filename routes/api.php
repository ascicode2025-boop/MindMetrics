<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

// Public auth routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
Route::post('/resend-otp', [AuthController::class, 'resendOtp']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

    // Peserta-only routes
    Route::middleware('role:peserta')->group(function () {
        // Future: tes DISC routes
    });

    // Admin-only routes
    Route::middleware('role:admin')->group(function () {
        // Future: admin panel routes
    });
});
