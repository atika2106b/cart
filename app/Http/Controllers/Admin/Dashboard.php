<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Order;
use Inertia\Inertia;
use Illuminate\Http\Request;

class Dashboard extends Controller
{
    public function index(Request $request)
    {
        $threshold = config('shop.low_stock_threshold', 5);

        $lowStockProducts = Product::where('stock_quantity', '>', 0)
            ->where('stock_quantity', '<=', $threshold)
            ->orderBy('stock_quantity', 'asc')
            ->get(['id','name','price','stock_quantity']);

        $recentOrders = Order::with('items')
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('admin/dashboard', [
            'lowStockProducts' => $lowStockProducts,
            'recentOrders' => $recentOrders,
        ]);
    }
}