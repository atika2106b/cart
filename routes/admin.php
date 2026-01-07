<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\Dashboard;

Route::prefix('admin')->name('admin.')->middleware(['auth', 'verified', \App\Http\Middleware\EnsureSuperAdmin::class])->group(function () {
    Route::get('dashboard', [Dashboard::class, 'index'])->name('dashboard');
});