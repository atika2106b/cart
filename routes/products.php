<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Products;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('products', [Products::class, 'index'])->name('products');
    Route::get('products/{product}', [Products::class, 'show'])->name('products.show');
});
