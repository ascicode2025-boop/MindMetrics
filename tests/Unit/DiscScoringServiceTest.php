<?php

namespace Tests\Unit;

use App\Services\DiscScoringService;
use PHPUnit\Framework\TestCase;

class DiscScoringServiceTest extends TestCase
{
    private DiscScoringService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new DiscScoringService();
    }

    public function test_calculate_scoring_correctly(): void
    {
        $questions = DiscScoringService::getQuestions();

        // 24 questions answers. Simulate D dominant answers.
        $answers = [];
        foreach ($questions as $q) {
            $mostD = null;
            $leastC = null;
            foreach ($q['options'] as $opt) {
                if ($opt['trait'] === 'D') {
                    $mostD = $opt['id'];
                }
                if ($opt['trait'] === 'C') {
                    $leastC = $opt['id'];
                }
            }
            $answers[$q['id']] = [
                'most' => $mostD,
                'least' => $leastC,
            ];
        }

        $expectedDCount = 0;
        $expectedCCount = 0;
        foreach ($questions as $q) {
            $hasD = false;
            $hasC = false;
            foreach ($q['options'] as $opt) {
                if ($opt['trait'] === 'D') $hasD = true;
                if ($opt['trait'] === 'C') $hasC = true;
            }
            if ($hasD) $expectedDCount++;
            if ($hasC) $expectedCCount++;
        }

        $result = $this->service->calculate($answers, $questions);

        // All D's were most, and C's were least
        $this->assertEquals($expectedDCount, $result['score_d']);
        $this->assertEquals(-$expectedCCount, $result['score_c']);
        $this->assertEquals('D', $result['dominant_profile']);
        $this->assertEquals(100, $result['percent_d']);
        $this->assertEquals(0, $result['percent_c']);
    }

    public function test_determine_dual_profile(): void
    {
        $questions = DiscScoringService::getQuestions();

        // Let's manually inject half D most and half C most to test DC profile
        $answers = [];
        foreach ($questions as $index => $q) {
            $mostTrait = ($index % 2 === 0) ? 'D' : 'C';
            $leastTrait = ($index % 2 === 0) ? 'I' : 'S';

            $mostId = null;
            $leastId = null;

            foreach ($q['options'] as $opt) {
                if ($opt['trait'] === $mostTrait) {
                    $mostId = $opt['id'];
                }
                if ($opt['trait'] === $leastTrait) {
                    $leastId = $opt['id'];
                }
            }

            $answers[$q['id']] = [
                'most' => $mostId,
                'least' => $leastId,
            ];
        }

        $result = $this->service->calculate($answers, $questions);

        // D and C should be close/equal, leading to a dual profile (DC or CD)
        $this->assertContains($result['dominant_profile'], ['DC', 'CD']);
        $this->assertNotNull($result['profile_name']);
        $this->assertNotNull($result['profile_tagline']);
    }
}
