import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { Form, Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function CartPage({ cart, auth }: any) {
    const items = cart.items || [];

    return (
        <AppHeaderLayout>
            <Head title="Your cart" />

            <div className="mx-auto max-w-6xl p-6 bg-neutral-900 text-neutral-100 rounded-md">
                <h1 className="text-2xl font-semibold text-neutral-100">Your cart</h1>

                {items.length === 0 ? (
                    <div className="mt-6 text-sm text-neutral-400">
                        Your cart is empty.
                    </div>
                ) : (
                    <div className="mt-6 space-y-4">
                        {items.map((it: any) => (
                            <Card key={it.id} className="p-4 bg-neutral-800 text-neutral-100 border border-neutral-700">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-medium text-neutral-100">
                                            {it.product.name}
                                        </div>
                                        <div className="text-sm text-neutral-300">
                                            ${parseFloat(it.product.price).toFixed(2)}
                                        </div>
                                        <div className="flex items-center gap-3 mt-1">
                                            <div className="text-xs text-neutral-400">{it.product.category?.name}</div>
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${it.product.stock_quantity > 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                                                {it.product.stock_quantity > 0 ? 'In stock' : 'Out of stock'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Form
                                            method="patch"
                                            action={`/cart/items/${it.id}`}
                                            className="flex items-center gap-2"
                                        >
                                            <input
                                                type="number"
                                                name="quantity"
                                                defaultValue={it.quantity}
                                                min={1}
                                                max={it.product.stock_quantity}
                                                className="w-16 rounded border bg-neutral-800 border-neutral-700 p-1 text-neutral-100"
                                            />
                                            <Button type="submit">
                                                Update
                                            </Button>
                                        </Form>

                                        <Form
                                            method="post"
                                            action={`/cart/items/${it.id}`}
                                            onSubmit={(e) =>
                                                e.currentTarget.setAttribute(
                                                    'data-method',
                                                    'delete',
                                                )
                                            }
                                        >
                                            <input
                                                type="hidden"
                                                name="_method"
                                                value="delete"
                                            />
                                            <Button variant="ghost">
                                                Remove
                                            </Button>
                                        </Form>
                                    </div>
                                </div>
                            </Card>
                        ))}

                        <div className="mt-4 flex items-center justify-between">
                            <Link href="/products">
                                <Button variant="ghost">
                                    Continue shopping
                                </Button>
                            </Link>

                            <Button onClick={() => router.post('/checkout')}>
                                Checkout
                            </Button>
                        </div>
                    </div>
                )}
            </div>

        
        </AppHeaderLayout>
    );
}
