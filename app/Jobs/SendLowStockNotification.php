<?php

namespace App\Jobs;

use App\Models\Product;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class SendLowStockNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $productId;

    /**
     * Create a new job instance.
     */
    public function __construct(int $productId)
    {
        $this->productId = $productId;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $product = Product::find($this->productId);
        if (! $product) {
            return;
        }

        $subject = "Low stock: {$product->name}";
        $body = "Product '{$product->name}' is low on stock ({$product->stock_quantity} remaining).";

        // Get all super-admin emails
        $admins = User::where('is_super_admin', true)
            ->pluck('email')
            ->filter()
            ->values()
            ->all();

        // Fallback to ADMIN_EMAIL or MAIL_FROM_ADDRESS
        if (empty($admins)) {
            $fallback = env('ADMIN_EMAIL', env('MAIL_FROM_ADDRESS', 'admin@example.com'));
            $admins = [$fallback];
        }

        try {
            Mail::raw($body, function ($m) use ($admins, $subject) {
                $fromAddress = config('mail.from.address') ?: env('MAIL_FROM_ADDRESS', 'noreply@example.com');
                $fromName = config('mail.from.name') ?: env('MAIL_FROM_NAME', 'Shopping Mart');

                $m->from($fromAddress, $fromName)->to($admins)->subject($subject);
            });
        } catch (\Throwable $e) {
            // Log failure but don't crash the worker
            Log::error('Failed to send low stock email', [
                'product_id' => $this->productId,
                'error' => $e->getMessage(),
            ]);
        }
    }
}