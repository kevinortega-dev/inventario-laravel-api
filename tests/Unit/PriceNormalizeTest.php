<?php

namespace Tests\Unit;

use App\Support\PriceNormalizer;
use PHPUnit\Framework\TestCase;

class PriceNormalizeTest extends TestCase
{
    public function test_normalizes_chilean_price_formats(): void
    {
        $this->assertSame('7990', PriceNormalizer::normalize('7.990'));
        $this->assertSame('7990.50', PriceNormalizer::normalize('7.990,50'));
        $this->assertSame('12990', PriceNormalizer::normalize('12 990'));
        $this->assertSame('12990.99', PriceNormalizer::normalize('12.990,99'));
    }
}
