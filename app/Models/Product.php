<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $fillable = [
        'category_id',
        'name',
        'price',
        'stock_quantity',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'stock_quantity' => 'integer',
    ];

    // These will automatically be included when you convert model to array/json
    protected $appends = [
        'is_low_stock',
        'is_out_of_stock',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    // Accessor: $product->is_low_stock
    public function getIsLowStockAttribute(): bool
    {
        $threshold = config('shop.low_stock_threshold', 5);

        return $this->stock_quantity > 0 && $this->stock_quantity <= $threshold;
    }

    // Accessor: $product->is_out_of_stock
    public function getIsOutOfStockAttribute(): bool
    {
        return $this->stock_quantity <= 0;
    }
}
