<?php

namespace App\Console\Commands;

use App\Models\Order;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class SendDailySalesReport extends Command
{
    /**
     * Run like:
     * php artisan report:daily-sales
     * php artisan report:daily-sales --date=2026-01-06
     */
    protected $signature = 'report:daily-sales {--date= : Date in YYYY-MM-DD format (defaults to today)}';

    protected $description = 'Send a daily sales report email for the given date (defaults to today)';

    public function handle(): int
    {
        // Use today by default (matches requirement: "sold that day")
        $date = $this->option('date')
            ? Carbon::parse($this->option('date'))
            : Carbon::today();

        $start = $date->copy()->startOfDay();
        $end = $date->copy()->endOfDay();
        $dateLabel = $date->toDateString();

        // Load orders + items + product (for names)
        $orders = Order::whereBetween('created_at', [$start, $end])
            ->with(['items.product'])
            ->get();

        $totalOrders = $orders->count();
        $totalRevenue = $orders->sum(fn ($o) => (float) ($o->total ?? 0));

        // Aggregate sold quantities by product
        $itemsSold = [];

        foreach ($orders as $order) {
            foreach ($order->items as $item) {
                $productId = $item->product_id;
                $productName = $item->product?->name ?? 'Unknown';

                if (!isset($itemsSold[$productId])) {
                    $itemsSold[$productId] = [
                        'name' => $productName,
                        'qty' => 0,
                    ];
                }

                $itemsSold[$productId]['qty'] += (int) $item->quantity;
            }
        }

        // Build email body
        $body = "Daily Sales Report for {$dateLabel}\n";
        $body .= "Total orders: {$totalOrders}\n";
        $body .= "Total revenue: {$totalRevenue}\n\n";
        $body .= "Items sold:\n";

        if (empty($itemsSold)) {
            $body .= "- No items sold.\n";
        } else {
            foreach ($itemsSold as $pid => $data) {
                $body .= "- {$data['name']} (Product ID: {$pid}): {$data['qty']}\n";
            }
        }

        $adminEmail = env('ADMIN_EMAIL', env('MAIL_FROM_ADDRESS', 'admin@example.com'));

        Mail::raw($body, function ($message) use ($adminEmail, $dateLabel) {
            $fromAddress = config('mail.from.address') ?: env('MAIL_FROM_ADDRESS', 'noreply@example.com');
            $fromName = config('mail.from.name') ?: env('MAIL_FROM_NAME', 'Shopping Mart');

            $message->from($fromAddress, $fromName)
                ->to($adminEmail)
                ->subject("Daily Sales Report: {$dateLabel}");
        });

        $this->info("Daily sales report sent to {$adminEmail} for {$dateLabel}");

        return self::SUCCESS;
    }
}
