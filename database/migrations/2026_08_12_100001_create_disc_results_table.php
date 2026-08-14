<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('disc_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Raw answers from participant
            $table->json('answers'); // {questionId: {most, least}}

            // Raw scores per trait
            $table->integer('score_d')->default(0);
            $table->integer('score_i')->default(0);
            $table->integer('score_s')->default(0);
            $table->integer('score_c')->default(0);

            // Percentages (0-100)
            $table->decimal('percent_d', 5, 2)->default(0);
            $table->decimal('percent_i', 5, 2)->default(0);
            $table->decimal('percent_s', 5, 2)->default(0);
            $table->decimal('percent_c', 5, 2)->default(0);

            // Profile determination
            $table->string('dominant_profile', 10)->default(''); // e.g. "IS", "DC", "D"
            $table->string('profile_name', 100)->default('');    // e.g. "THE INSPIRER"
            $table->string('profile_tagline', 150)->default(''); // e.g. "The People Person"
            $table->string('profile_quote', 255)->default('');   // Short quote

            // AI-generated narrative content
            $table->text('ai_about')->nullable();          // 2-paragraph personal description
            $table->text('ai_communication')->nullable();  // Communication style paragraph
            $table->json('ai_strengths')->nullable();      // [{title, desc}]
            $table->json('ai_watchouts')->nullable();      // [string]

            $table->timestamp('completed_at')->useCurrent();
            $table->timestamps();

            // Index for efficient latest-result queries
            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('disc_results');
    }
};
