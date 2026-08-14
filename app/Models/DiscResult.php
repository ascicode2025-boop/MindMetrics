<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DiscResult extends Model
{
    protected $fillable = [
        'user_id',
        'answers',
        'score_d', 'score_i', 'score_s', 'score_c',
        'percent_d', 'percent_i', 'percent_s', 'percent_c',
        'dominant_profile',
        'profile_name',
        'profile_tagline',
        'profile_quote',
        'ai_about',
        'ai_communication',
        'ai_strengths',
        'ai_watchouts',
        'completed_at',
    ];

    protected $casts = [
        'answers'       => 'array',
        'ai_strengths'  => 'array',
        'ai_watchouts'  => 'array',
        'completed_at'  => 'datetime',
        'score_d'       => 'integer',
        'score_i'       => 'integer',
        'score_s'       => 'integer',
        'score_c'       => 'integer',
        'percent_d'     => 'float',
        'percent_i'     => 'float',
        'percent_s'     => 'float',
        'percent_c'     => 'float',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
