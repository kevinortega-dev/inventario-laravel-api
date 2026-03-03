<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $price = $this->input('price');

        if (is_string($price)) {
            // Permite "7.990" o "7.990,50" o "7990,50"
            $normalized = str_replace([' ', "\u{00A0}"], '', $price); // espacios normales y NBSP
            $normalized = str_replace('.', '', $normalized);          // quita separador de miles
            $normalized = str_replace(',', '.', $normalized);         // coma decimal -> punto

            $this->merge([
                'price' => $normalized,
            ]);
        }
    }

    public function rules(): array
    {
        return [
            'sku' => ['required', 'string', 'max:50', 'unique:products,sku'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:1000'],
            'price' => ['required', 'numeric', 'min:0'],
            'is_active' => ['required', 'boolean'],
            'category_id' => ['nullable', 'exists:categories,id'],
        ];
    }
}