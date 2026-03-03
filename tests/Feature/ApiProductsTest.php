<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiProductsTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_create_product_via_api(): void
    {
        $category = Category::create([
            'name' => 'Testing',
            'slug' => 'testing',
        ]);

        $payload = [
            'sku' => 'SKU-TEST-001',
            'name' => 'Producto test API',
            'description' => 'Creado desde Feature Test',
            'price' => 9990,
            'is_active' => true,
            'category_id' => $category->id,
        ];

        $response = $this->postJson('/api/products', $payload);

        $response->assertStatus(201);
        $response->assertJsonFragment([
            'sku' => 'SKU-TEST-001',
            'name' => 'Producto test API',
            'is_active' => true,
            'category_id' => $category->id,
        ]);

        $this->assertDatabaseHas('products', [
            'sku' => 'SKU-TEST-001',
            'name' => 'Producto test API',
            'category_id' => $category->id,
        ]);
    }

    public function test_can_list_products_via_api(): void
    {
        $category = Category::create([
            'name' => 'Testing',
            'slug' => 'testing',
        ]);

        Product::create([
            'sku' => 'SKU-TEST-AAA',
            'name' => 'Producto AAA',
            'description' => null,
            'price' => 1000,
            'is_active' => true,
            'category_id' => $category->id,
        ]);

        $response = $this->getJson('/api/products');

        $response->assertOk();
        $response->assertJsonStructure([
            'current_page',
            'data' => [
                '*' => ['id', 'sku', 'name', 'price', 'is_active', 'category_id', 'category'],
            ],
        ]);

        $response->assertJsonFragment([
            'sku' => 'SKU-TEST-AAA',
            'name' => 'Producto AAA',
        ]);
    }
}
