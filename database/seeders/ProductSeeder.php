<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            // Clear Cases
            [
                'name' => 'Crystal Shield',
                'slug' => 'crystal-shield',
                'description' => 'Ultra-clear protective case with anti-scratch coating and enhanced drop protection.',
                'price' => 699.00,
                'compare_price' => 899.00,
                'sku' => 'CS-001',
                'category_id' => 1, // Clear Cases
                'brand' => 'CaseCraft',
                'material' => 'TPU + Polycarbonate',
                'protection_level' => 'Military Grade',
                'warranty' => '1 Year',
                'stock_quantity' => 50,
                'is_featured' => true,
                'is_best_seller' => true,
            ],
            [
                'name' => 'Crystal Flex',
                'slug' => 'crystal-flex',
                'description' => 'Flexible clear case with shock-absorbing corners and wireless charging compatible.',
                'price' => 589.00,
                'compare_price' => 789.00,
                'sku' => 'CF-002',
                'category_id' => 1,
                'brand' => 'CaseCraft',
                'material' => 'Flexible TPU',
                'protection_level' => 'Standard',
                'warranty' => '6 Months',
                'stock_quantity' => 35,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            // Rugged Cases
            [
                'name' => 'DropGuard Max',
                'slug' => 'dropguard-max',
                'description' => 'Maximum protection case with built-in screen protector and kickstand.',
                'price' => 999.00,
                'compare_price' => 1299.00,
                'sku' => 'DG-003',
                'category_id' => 2, // Rugged Cases
                'brand' => 'CaseCraft',
                'material' => 'Multi-Layer Protection',
                'protection_level' => 'Extreme',
                'warranty' => '2 Years',
                'stock_quantity' => 25,
                'is_featured' => true,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Titan Grip',
                'slug' => 'titan-grip',
                'description' => 'Heavy-duty case with enhanced grip and military-grade drop protection.',
                'price' => 849.00,
                'compare_price' => 1099.00,
                'sku' => 'TG-004',
                'category_id' => 2,
                'brand' => 'CaseCraft',
                'material' => 'Polycarbonate + TPU',
                'protection_level' => 'Military Grade',
                'warranty' => '1.5 Years',
                'stock_quantity' => 30,
                'is_featured' => true,
                'is_best_seller' => true,
            ],
            // Designer Cases
            [
                'name' => 'Aura Pattern',
                'slug' => 'aura-pattern',
                'description' => 'Stylish case with unique aura pattern design and smooth finish.',
                'price' => 749.00,
                'compare_price' => 949.00,
                'sku' => 'AP-005',
                'category_id' => 3, // Designer Cases
                'brand' => 'CaseCraft',
                'material' => 'Hard Plastic',
                'protection_level' => 'Standard',
                'warranty' => '6 Months',
                'stock_quantity' => 40,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Neo Grid',
                'slug' => 'neo-grid',
                'description' => 'Modern grid pattern design with metallic finish and slim profile.',
                'price' => 929.00,
                'compare_price' => 1129.00,
                'sku' => 'NG-006',
                'category_id' => 3,
                'brand' => 'CaseCraft',
                'material' => 'Polycarbonate',
                'protection_level' => 'Standard Plus',
                'warranty' => '1 Year',
                'stock_quantity' => 28,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            // Custom Cases
            [
                'name' => 'Photo Print Case',
                'slug' => 'photo-print-case',
                'description' => 'Personalized case with your favorite photos printed in high quality.',
                'price' => 1199.00,
                'compare_price' => 1499.00,
                'sku' => 'PP-007',
                'category_id' => 4, // Custom Cases
                'brand' => 'CaseCraft Custom',
                'material' => 'Hard Plastic',
                'protection_level' => 'Standard',
                'warranty' => '6 Months',
                'stock_quantity' => 0, // Made to order
                'is_featured' => true,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Print Your Style',
                'slug' => 'print-your-style',
                'description' => 'Design your own case with custom text, images, and colors.',
                'price' => 999.00,
                'compare_price' => 1299.00,
                'sku' => 'PYS-008',
                'category_id' => 4,
                'brand' => 'CaseCraft Custom',
                'material' => 'UV Printed Plastic',
                'protection_level' => 'Standard',
                'warranty' => '3 Months',
                'stock_quantity' => 0, // Made to order
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            // MagSafe Cases
            [
                'name' => 'Mag Ring Case',
                'slug' => 'mag-ring-case',
                'description' => 'MagSafe compatible case with built-in ring holder and kickstand.',
                'price' => 1049.00,
                'compare_price' => 1349.00,
                'sku' => 'MR-009',
                'category_id' => 5, // MagSafe Cases
                'brand' => 'CaseCraft',
                'material' => 'TPU + Metal Ring',
                'protection_level' => 'Standard Plus',
                'warranty' => '1 Year',
                'stock_quantity' => 32,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Neo Frost Shield',
                'slug' => 'neo-frost-shield',
                'description' => 'Frosted MagSafe case with premium feel and strong protection.',
                'price' => 1299.00,
                'compare_price' => 1599.00,
                'sku' => 'NFS-010',
                'category_id' => 5,
                'brand' => 'CaseCraft',
                'material' => 'Frosted TPU',
                'protection_level' => 'Premium',
                'warranty' => '1.5 Years',
                'stock_quantity' => 15,
                'is_featured' => true,
                'is_best_seller' => true,
            ],
            // Additional Products
            [
                'name' => 'Air Matte Case',
                'slug' => 'air-matte-case',
                'description' => 'Lightweight matte finish case with anti-fingerprint coating.',
                'price' => 649.00,
                'compare_price' => 849.00,
                'sku' => 'AM-011',
                'category_id' => 1,
                'brand' => 'CaseCraft',
                'material' => 'Matte TPU',
                'protection_level' => 'Standard',
                'warranty' => '6 Months',
                'stock_quantity' => 45,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Carbon Shield',
                'slug' => 'carbon-shield',
                'description' => 'Carbon fiber design case with premium protection and style.',
                'price' => 799.00,
                'compare_price' => 999.00,
                'sku' => 'CS-012',
                'category_id' => 2,
                'brand' => 'CaseCraft',
                'material' => 'Carbon Fiber + TPU',
                'protection_level' => 'Premium',
                'warranty' => '1 Year',
                'stock_quantity' => 22,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Glow Edge',
                'slug' => 'glow-edge',
                'description' => 'Case with glowing edges for visibility and style at night.',
                'price' => 849.00,
                'compare_price' => 1049.00,
                'sku' => 'GE-013',
                'category_id' => 3,
                'brand' => 'CaseCraft',
                'material' => 'Glow-in-Dark Plastic',
                'protection_level' => 'Standard',
                'warranty' => '6 Months',
                'stock_quantity' => 18,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
            [
                'name' => 'Frost Air Case',
                'slug' => 'frost-air-case',
                'description' => 'Ultra-light frosted case with premium feel and protection.',
                'price' => 899.00,
                'compare_price' => 1099.00,
                'sku' => 'FA-014',
                'category_id' => 1,
                'brand' => 'CaseCraft',
                'material' => 'Frosted TPU',
                'protection_level' => 'Standard Plus',
                'warranty' => '1 Year',
                'stock_quantity' => 38,
                'is_featured' => false,
                'is_best_seller' => false,
            ],
        ];

        foreach ($products as $product) {
            $createdProduct = \App\Models\Product::create($product);
            
            // Create inventory record
            \App\Models\Inventory::create([
                'product_id' => $createdProduct->id,
                'quantity' => $product['stock_quantity'],
                'low_stock_threshold' => 10,
                'last_updated' => now(),
            ]);
        }
    }
}
