<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        \App\Models\User::create([
            'name' => 'Admin User',
            'email' => 'admin@casecraft.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
            'role' => 'admin',
            'phone' => '09123456789',
            'address' => '123 Admin Street',
            'city' => 'Manila',
            'province' => 'Metro Manila',
            'postal_code' => '1000',
        ]);

        // Create sample customers
        $customers = [
            [
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => \Illuminate\Support\Facades\Hash::make('password'),
                'role' => 'customer',
                'phone' => '09123456789',
                'address' => '456 Customer Ave',
                'city' => 'Quezon City',
                'province' => 'Metro Manila',
                'postal_code' => '1100',
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane@example.com',
                'password' => \Illuminate\Support\Facades\Hash::make('password'),
                'role' => 'customer',
                'phone' => '09234567890',
                'address' => '789 Shopper Blvd',
                'city' => 'Makati',
                'province' => 'Metro Manila',
                'postal_code' => '1200',
            ],
            [
                'name' => 'Mike Johnson',
                'email' => 'mike@example.com',
                'password' => \Illuminate\Support\Facades\Hash::make('password'),
                'role' => 'customer',
                'phone' => '09345678901',
                'address' => '321 Buyer Street',
                'city' => 'Pasig',
                'province' => 'Metro Manila',
                'postal_code' => '1600',
            ],
        ];

        foreach ($customers as $customer) {
            \App\Models\User::create($customer);
        }
    }
}
