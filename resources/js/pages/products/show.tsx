import { Head, Link } from '@inertiajs/react';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Form } from '@inertiajs/react';

export default function ProductShow({ product }: any) {
    return (
        <AppHeaderLayout>
            <Head title={product.name} />

            <div className="mx-auto max-w-6xl p-6">
                <div className="grid gap-6">
                    <div>
                        <Card className="p-6 bg-neutral-900 text-neutral-100 border border-neutral-800">
                            <h1 className="text-2xl font-semibold text-neutral-100">{product.name}</h1>
                            <div className="mt-2 text-neutral-300">{product.category?.name}</div>
                            <div className="mt-4 text-lg font-medium text-neutral-100">${parseFloat(product.price).toFixed(2)}</div>
                            <div className="mt-4 flex items-center gap-3">
                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-sm ${product.stock_quantity > 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                                    {product.stock_quantity > 0 ? 'In stock' : 'Out of stock'}
                                </span>
                                <div className="text-sm text-neutral-300">Stock: {product.stock_quantity}</div>
                            </div>
                            <div className="mt-6 flex items-center gap-3">
                                <Form method="post" action="/cart/items">
                                    <input type="hidden" name="product_id" value={product.id} />
                                    <input type="hidden" name="quantity" value={1} />
                                    <Button type="submit" disabled={product.stock_quantity <= 0}>Add to cart</Button>
                                </Form>
                                <Link href="/products">
                                    <Button variant="ghost">Back to products</Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </AppHeaderLayout>
    );
}
