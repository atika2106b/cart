import { login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
    const { auth } = usePage<SharedData>().props;

    const featuredProducts = [
        { id: 1, name: 'Wireless Headphones', price: 79.99, emoji: '🎧' },
        { id: 2, name: 'Smart Watch', price: 199.99, emoji: '⌚' },
        { id: 3, name: 'Portable Speaker', price: 49.99, emoji: '🔊' },
        { id: 4, name: 'Phone Case', price: 19.99, emoji: '📱' },
    ];

    return (
        <>
            <Head title="Welcome - Shopping Mart">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
                <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80 dark:border-slate-800">
                    <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="flex items-center gap-2">
                                <div className="rounded-md bg-blue-600 p-1 text-white">SS</div>
                                <span className="font-semibold text-slate-900 dark:text-white">Shopping Mart</span>
                            </Link>

                            <nav className="hidden md:flex items-center gap-6">
                                <Link href="#featured" className="text-sm text-slate-600 dark:text-slate-300">Featured</Link>
                                <Link href="#features" className="text-sm text-slate-600 dark:text-slate-300">Features</Link>
                            </nav>

                            <div className="flex items-center gap-3">
                                {auth.user ? (
                                    <Link href="/products">
                                        <Button>Shop</Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={login()}>
                                            <Button variant="ghost" size="sm">Log in</Button>
                                        </Link>
                                        {canRegister && (
                                            <Link href={register()}>
                                                <Button size="sm">Register</Button>
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
                    {/* Hero */}
                    <section className="grid gap-8 md:grid-cols-2 md:items-center">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">A simple, delightful store</h1>
                            <p className="mt-4 text-slate-600 dark:text-slate-300">Browse curated products, add them to your cart and checkout securely. Cart is persisted to your account.</p>

                            <div className="mt-6 flex items-center gap-3">
                                <Link href="/products">
                                    <Button>Browse Products</Button>
                                </Link>
                                <Link href="#features">
                                    <Button variant="ghost">Why Shopping Mart</Button>
                                </Link>
                            </div>
                        </div>

                        <div className="order-first md:order-last">
                            <div className="rounded-lg bg-white p-6 shadow dark:bg-slate-800">
                                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-200">Top picks</h3>
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    {featuredProducts.map((p) => (
                                        <Card key={p.id} className="p-3">
                                            <div className="flex items-center gap-3">
                                                <div className="text-2xl">{p.emoji}</div>
                                                <div>
                                                    <div className="font-medium text-slate-800 dark:text-white">{p.name}</div>
                                                    <div className="text-sm text-slate-500 dark:text-slate-400">${p.price.toFixed(2)}</div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section id="features" className="mt-12 grid gap-6 md:grid-cols-3">
                        <div className="rounded-lg bg-white p-6 text-center shadow dark:bg-slate-800">
                            <h4 className="font-semibold">Secure Checkout</h4>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Transactions through your account with stock-safe checkout.</p>
                        </div>
                        <div className="rounded-lg bg-white p-6 text-center shadow dark:bg-slate-800">
                            <h4 className="font-semibold">User-specific Cart</h4>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Your cart is stored in the database and linked to your account.</p>
                        </div>
                        <div className="rounded-lg bg-white p-6 text-center shadow dark:bg-slate-800">
                            <h4 className="font-semibold">Notifications & Reports</h4>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Low-stock alerts and daily sales reports (optional setup).</p>
                        </div>
                    </section>

                    {/* Featured products grid anchor */}
                    <section id="featured" className="mt-12">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Featured products</h2>
                            <Link href="/products" className="text-sm text-slate-600 dark:text-slate-300">See all</Link>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredProducts.map((p) => (
                                <Card key={p.id} className="p-4">
                                    <div className="flex flex-col items-start gap-3">
                                        <div className="rounded-md bg-slate-100 p-3 text-2xl dark:bg-slate-700">{p.emoji}</div>
                                        <div className="w-full">
                                            <div className="flex items-center justify-between">
                                                <div className="font-medium text-slate-800 dark:text-white">{p.name}</div>
                                                <Badge>${p.price.toFixed(2)}</Badge>
                                            </div>
                                            <div className="mt-3 flex w-full items-center justify-between">
                                                <Link href="/products">
                                                    <Button size="sm">View</Button>
                                                </Link>
                                                <span className="text-sm text-slate-500 dark:text-slate-400">In stock</span>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <footer className="mt-16 border-t pt-6 text-center text-sm text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Shopping Mart — Built with Laravel + Inertia</footer>
                </main>
            </div>
        </>
    );
}