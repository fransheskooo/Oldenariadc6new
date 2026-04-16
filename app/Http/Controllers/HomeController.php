<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;

class HomeController extends Controller
{
    public function index()
    {
        // Get featured products
        $featuredProducts = Product::with('category')
            ->where('is_featured', true)
            ->where('is_active', true)
            ->take(8)
            ->get();

        // Get best seller product
        $bestSellers = Product::with('category')
            ->where('is_best_seller', true)
            ->where('is_active', true)
            ->first();

        // Get active categories
        $categories = Category::where('is_active', true)
            ->take(4)
            ->get();

        return inertia('Home', [
            'featuredProducts' => $featuredProducts,
            'bestSellers' => $bestSellers,
            'categories' => $categories
        ]);
    }
}
