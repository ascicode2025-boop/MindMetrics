<?php

namespace Tests\Unit;

use App\Services\GeminiAnalysisService;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GeminiAnalysisServiceTest extends TestCase
{
    private GeminiAnalysisService $service;
    private array $fakeScore;

    protected function setUp(): void
    {
        parent::setUp();
        // Force the GEMINI_API_KEY environment variable to be present for the test
        putenv('GEMINI_API_KEY=test_api_key_123');
        $this->service = new GeminiAnalysisService();

        $this->fakeScore = [
            'dominant_profile' => 'DC',
            'profile_name' => 'THE STRATEGIST',
            'profile_tagline' => 'Pemikir Strategis',
            'percent_d' => 46,
            'percent_i' => 21,
            'percent_s' => 0,
            'percent_c' => 33,
            'fallback' => [
                'about' => 'Fallback about text',
                'communication' => 'Fallback communication text',
                'strengths' => [['title' => 'Fallback strength', 'desc' => 'desc']],
                'watchouts' => ['Fallback watchout'],
            ],
        ];
    }

    protected function tearDown(): void
    {
        putenv('GEMINI_API_KEY');
        parent::tearDown();
    }

    public function test_analyze_returns_parsed_data_on_success(): void
    {
        $mockResponse = [
            'candidates' => [
                [
                    'content' => [
                        'parts' => [
                            [
                                'text' => json_encode([
                                    'about' => 'AI generated about text.',
                                    'communication' => 'AI generated communication text.',
                                    'strengths' => [
                                        ['title' => 'Strength 1', 'desc' => 'desc 1'],
                                        ['title' => 'Strength 2', 'desc' => 'desc 2'],
                                        ['title' => 'Strength 3', 'desc' => 'desc 3'],
                                    ],
                                    'watchouts' => [
                                        'Watchout 1',
                                        'Watchout 2',
                                        'Watchout 3',
                                    ],
                                ]),
                            ],
                        ],
                    ],
                ],
            ],
        ];

        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response($mockResponse, 200),
        ]);

        $result = $this->service->analyze($this->fakeScore);

        $this->assertEquals('AI generated about text.', $result['about']);
        $this->assertEquals('AI generated communication text.', $result['communication']);
        $this->assertCount(3, $result['strengths']);
        $this->assertEquals('Strength 1', $result['strengths'][0]['title']);
    }

    public function test_analyze_returns_fallback_on_api_error(): void
    {
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response(['error' => 'Not Found'], 404),
        ]);

        $result = $this->service->analyze($this->fakeScore);

        $this->assertEquals('Fallback about text', $result['about']);
        $this->assertEquals('Fallback communication text', $result['communication']);
    }

    public function test_analyze_returns_fallback_on_invalid_json(): void
    {
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([
                'candidates' => [
                    [
                        'content' => [
                            'parts' => [
                                [
                                    'text' => 'invalid non-json text',
                                ],
                            ],
                        ],
                    ],
                ],
            ], 200),
        ]);

        $result = $this->service->analyze($this->fakeScore);

        $this->assertEquals('Fallback about text', $result['about']);
    }
}
