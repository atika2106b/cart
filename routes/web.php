<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

require __DIR__ . '/products.php';
require __DIR__ . '/cart.php';
require __DIR__ . '/admin.php';
require __DIR__ . '/settings.php';