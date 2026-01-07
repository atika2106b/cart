# Simple E-commerce Shopping Cart

This is a compact e-commerce starter built with Laravel + Inertia (React) + Tailwind CSS. It implements a DB-backed per-user cart, transactional checkout with stock decrement, queued low-stock notifications, and a scheduled daily sales report command.

Features
- Browse products by category
- Product detail pages
- DB-backed per-user cart (add/update/remove)
- Header cart sheet + full cart page
- Checkout with stock updates and order creation
- Low-stock notification job (queued)
- Scheduled daily sales report command
- Admin dashboard with low-stock & recent orders

Tech stack
- Backend: Laravel
- Frontend: Inertia + React
- Styling: Tailwind CSS + shadcn UI components
- Queue: database (recommended)

Prerequisites
- PHP 8.1+ and Composer
- Node 16+/npm
- MySQL / MariaDB (or other supported DB)

Quick start (development)
1. Clone the repo
	git clone <your-repo-url>
2. Install PHP deps
	composer install
3. Copy env and update values
	cp .env.example .env
	(set DB_*, MAIL_*, ADMIN_EMAIL, etc.)
4. Generate app key
	php artisan key:generate
5. Install JS deps and build assets
	npm install
	npm run dev
6. Run migrations and seeders
	php artisan migrate --seed
7. Start dev server
	php artisan serve

Environment variables (recommended)
Add or verify these in your `.env`:

MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mail_user
MAIL_PASSWORD=your_mail_pass
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS=reports@yourdomain.com
MAIL_FROM_NAME="Shopping Mart"

ADMIN_EMAIL=admin@yourdomain.com

QUEUE_CONNECTION=database

Queue setup
1. Create queue table migration
	php artisan queue:table
2. Run migrations
	php artisan migrate
3. Start a worker (development)
	php artisan queue:work --tries=3

On production, run the worker under Supervisor or systemd to ensure it stays running.

Scheduler (cron)
- The project registers `report:daily-sales` in `app/Console/Kernel.php` to run daily at 20:00 server time.
- To enable scheduling, add this crontab entry on the server:

```cron
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```

Running the daily report manually
```bash
php artisan report:daily-sales
```

Testing
- There are no bundled automated tests yet. Recommended next step: add feature tests for cart and checkout (Pest or PHPUnit).

Deployment notes
- Build production assets: `npm run build`
- Ensure `.env` is configured for production mailer and DB
- Run migrations, start queue workers, and enable cron scheduler as above

Repository & submission
- Push the repository to GitHub and add the reviewer (`@dylanmichaelryan`) as a collaborator.

Loom/demo checklist
- See `LOOM_SCRIPT.md` for a short script to record your walkthrough video.

Need help?
- I can add Supervisor/systemd examples, basic feature tests, CI workflow, or help push to GitHub and draft the Loom recording.

