import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];

export default function Dashboard() {
    const { auth, categories = [] } = usePage<SharedData>().props as any;
    return (
        <AppHeaderLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4 bg-neutral-900 text-neutral-100">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold text-neutral-100">{
                            auth?.user ? `${auth.user.full_name}` : 'Welcome'
                        }</h2>
                        <p className="text-sm text-neutral-300">Quick links to get started</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link href="/products">
                            <Button>Browse products</Button>
                        </Link>
                        <Link href="/cart">
                            <Button variant="ghost">View cart</Button>
                        </Link>
                        <Link href="/orders">
                            <Button variant="ghost">Orders</Button>
                        </Link>
                    </div>
                </div>
                <section className="mt-4">
                    {categories.length > 0 ? (
                        <div className="mt-4 space-y-8">
                            {categories.map((cat: any) => (
                                <section key={cat.id}>
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-neutral-100">{cat.name}</h3>
                                        <div className="text-sm text-neutral-400">{(cat.products || []).length} items</div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                        {(cat.products || []).map((p: any) => (
                                            <Card
                                                key={p.id}
                                                className="p-4 bg-neutral-800 text-neutral-100 border border-neutral-700 shadow-sm"
                                            >
                                                <div className="flex flex-col gap-3">
                                                    <div className="flex items-center justify-between">
                                                        <div className="font-medium text-neutral-100">{p.name}</div>
                                                        <Badge className="bg-neutral-700 text-neutral-100">{cat.name}</Badge>
                                                    </div>
                                                    <div className="text-sm text-neutral-300">${parseFloat(p.price).toFixed(2)}</div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${p.stock_quantity > 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                                                                {p.stock_quantity > 0 ? 'In stock' : 'Out of stock'}
                                                            </span>
                                                        </div>
                                                        <Link href={`/products/${p.id}`} className="text-sm text-accent-foreground">
                                                            View
                                                        </Link>
                                                    </div>
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    ) : (
                        <div className="text-sm text-neutral-400">No products found.</div>
                    )}
                </section>
            </div>
        </AppHeaderLayout>
    );
}
