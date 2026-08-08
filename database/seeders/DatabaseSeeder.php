<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin user
        User::updateOrCreate(
            ['email' => 'admin@mindmetrics.com'],
            [
                'name'              => 'Admin MindMetrics',
                'password'          => Hash::make('admin123'),
                'role'              => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // Test peserta user (already verified)
        User::updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'name'              => 'Test Peserta',
                'password'          => Hash::make('password'),
                'role'              => 'peserta',
                'email_verified_at' => now(),
            ]
        );
    }
}
