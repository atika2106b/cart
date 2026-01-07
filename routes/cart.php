<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserCart as Cart;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('cart', [Cart::class, 'index'])->name('cart.index');
    Route::post('cart/items', [Cart::class, 'store'])->name('cart.items.store');
    Route::patch('cart/items/{item}', [Cart::class, 'update'])->name('cart.items.update');
    Route::delete('cart/items/{item}', [Cart::class, 'destroy'])->name('cart.items.destroy');
    Route::post('checkout', [\App\Http\Controllers\Checkout::class, 'store'])->name('checkout.store');
});
