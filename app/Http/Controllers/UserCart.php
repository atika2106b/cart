<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class UserCart extends Controller
{
    use AuthorizesRequests;
    public function index(Request $request)
    {
        $user = auth()->user();

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);
        $cart->load('items.product.category');


        if ($request->expectsJson()) {
            return response()->json($cart);
        }

        return Inertia::render('cart/index', [
            'cart' => $cart,
        ]);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
            'quantity' => 'nullable|integer|min:1',
        ], [
            'product_id.required' => 'Please select a product.',
            'product_id.integer' => 'Invalid product identifier.',
            'product_id.exists' => 'Selected product does not exist.',
            'quantity.integer' => 'Quantity must be a whole number.',
            'quantity.min' => 'Quantity must be at least 1.',
        ]);

        $user = auth()->user();
        $cart = Cart::firstOrCreate(['user_id' => $user->id]);

        $product = Product::findOrFail($validatedData['product_id']);
        $quantityRequested = $validatedData['quantity'] ?? 1;

        // Server-side stock checks with user-friendly error messages
        if ($product->stock_quantity <= 0) {
            return back()->withErrors(['quantity' => 'Product is out of stock.']);
        }

        if ($quantityRequested > $product->stock_quantity) {
            return back()->withErrors(['quantity' => "Only {$product->stock_quantity} items are available in stock."]);
        }

        $item = $cart->items()->where('product_id', $product->id)->first();

        if ($item) {
            $newQuantity = $item->quantity + $quantityRequested;
            $item->quantity = min($product->stock_quantity, $newQuantity);
            $item->save();
        } else {
            $cart->items()->create([
                'product_id' => $product->id,
                'quantity' => $quantityRequested,
            ]);
        }

        return back()->with('success', 'Product added to cart');
    }

    public function update(Request $request, CartItem $item)
    {
        // ownership check
        if ($item->cart->user_id !== auth()->id()) {
            abort(403, 'This action is unauthorized.');
        }
        $data = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $product = $item->product()->first();
        $quantity = min($data['quantity'], $product->stock_quantity);

        $item->quantity = $quantity;
        $item->save();

        return back()->with('success', 'Cart updated');
    }

    public function destroy(Request $request, CartItem $item)
    {
        // ownership check
        if ($item->cart->user_id !== auth()->id()) {
            abort(403, 'This action is unauthorized.');
        }
        $item->delete();

        return back()->with('success', 'Item removed');
    }
}
