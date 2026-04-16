<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Clear Cases',
                'slug' => 'clear-cases',
                'description' => 'Transparent cases that showcase your phone\'s original design while providing protection.',
                'is_active' => true,
            ],
            [
                'name' => 'Rugged Cases',
                'slug' => 'rugged-cases',
                'description' => 'Heavy-duty cases designed for maximum protection against drops and impacts.',
                'is_active' => true,
            ],
            [
                'name' => 'Designer Cases',
                'slug' => 'designer-cases',
                'description' => 'Stylish cases with unique designs and patterns to express your personality.',
                'is_active' => true,
            ],
            [
                'name' => 'Custom Cases',
                'slug' => 'custom-cases',
                'description' => 'Personalized cases with your own photos, designs, or artwork.',
                'is_active' => true,
            ],
            [
                'name' => 'MagSafe Cases',
                'slug' => 'magsafe-cases',
                'description' => 'Cases compatible with MagSafe accessories and wireless charging.',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            \App\Models\Category::create($category);
        }
    }
}
