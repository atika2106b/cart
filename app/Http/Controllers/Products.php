<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class Products extends Controller
{
    /**
     * Display a listing of products for the dashboard.
     */
    public function index(Request $request)
    {
        // Load categories with their products to group products by category on the frontend
        $categories = Category::with(['products' => function ($q) {
            $q->select(['id', 'category_id', 'name', 'price', 'stock_quantity']);
        }])->get();

        return Inertia::render('dashboard', [
            'categories' => $categories,
        ]);
    }

    /**
     * Display a single product detail page.
     */
    public function show(Product $product)
    {
        $product->load('category');

        return Inertia::render('products/show', [
            'product' => $product,
        ]);
    }
}
