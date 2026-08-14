<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DiscResultController;
use Illuminate\Support\Facades\Route;

// Public auth routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:30,1');
Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
Route::post('/resend-otp', [AuthController::class, 'resendOtp']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/change-password', [AuthController::class, 'changePassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

    // Peserta-only routes
    Route::middleware('role:peserta')->group(function () {
        Route::post('/disc/submit',        [DiscResultController::class, 'submit'])->middleware('throttle:5,10');
        Route::get('/disc/result',         [DiscResultController::class, 'result']);
        Route::get('/disc/history',        [DiscResultController::class, 'history']);
        Route::post('/disc/compatibility', [DiscResultController::class, 'compatibility']);
    });

    // Admin-only routes
    Route::middleware(['role:admin'])->group(function () {
        Route::get('/admin/stats',                             [DiscResultController::class, 'adminStats']);
        Route::get('/admin/participants',                      [DiscResultController::class, 'adminParticipants']);
        Route::get('/admin/participants/{userId}/result',      [DiscResultController::class, 'adminParticipantResult']);
    });
});

