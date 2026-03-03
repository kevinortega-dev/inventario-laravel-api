<?php

namespace App\Support;

class PriceNormalizer
{
    public static function normalize(string $value): string
    {
        $normalized = str_replace([' ', "\u{00A0}"], '', $value);
        $normalized = str_replace('.', '', $normalized);
        $normalized = str_replace(',', '.', $normalized);

        return $normalized;
    }
}
