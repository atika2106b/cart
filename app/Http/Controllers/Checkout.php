<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use App\Jobs\SendLowStockNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class Checkout extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();

        $cart = Cart::where('user_id', $user->id)->with('items.product')->first();

        if (!$cart || $cart->items->isEmpty()) {
            return back()->withErrors(['cart' => 'Your cart is empty.']);
        }

        DB::beginTransaction();

        try {
            $total = 0;

            $order = Order::create([
                'user_id' => $user->id,
                'total' => 0,
                'status' => 'pending',
            ]);

            foreach ($cart->items as $item) {
                $product = $item->product;

                // ensure we have the latest stock and prevent oversell
                $product->refresh();

                $qty = min($item->quantity, $product->stock_quantity);

                if ($qty <= 0) continue;

                $lineTotal = $product->price * $qty;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'unit_price' => $product->price,
                    'quantity' => $qty,
                    'line_total' => $lineTotal,
                ]);

                $total += $lineTotal;

                // decrement stock
                $product->stock_quantity = max(0, $product->stock_quantity - $qty);
                $product->save();

                // dispatch low-stock notification if threshold crossed
                $threshold = config('shop.low_stock_threshold', 5);
                if ($product->stock_quantity > 0 && $product->stock_quantity <= $threshold) {
                    SendLowStockNotification::dispatch($product->id);
                }
            }

            $order->total = $total;
            $order->status = 'completed';
            $order->save();

            // empty cart
            $cart->items()->delete();

            DB::commit();

            return redirect('/products')->with('success', 'Order placed successfully.');
        } catch (\Throwable $e) {
            DB::rollBack();
            report($e);
            return back()->withErrors(['checkout' => 'There was a problem processing your order.']);
        }
    }
}
