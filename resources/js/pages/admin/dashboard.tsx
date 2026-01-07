import React from 'react'
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout'
import { Link } from '@inertiajs/react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AdminDashboard({ lowStockProducts = [], recentOrders = [] }: any) {
    const lowCount = (lowStockProducts || []).length;
    const recentCount = (recentOrders || []).length;
    const totalRecentSales = (recentOrders || []).reduce((s: number, o: any) => s + Number(o.total || 0), 0);

    return (
      <AppSidebarLayout>
        <div className="max-w-7xl p-6 no-scrollbar">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-neutral-100">Shopping Mart — Admin Dashboard</h1>
              <p className="text-sm text-neutral-400 mt-1">Overview of store activity and low-stock alerts</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="inline-flex items-center rounded-md bg-emerald-600 px-3 py-1 text-sm font-medium text-white">Welcome back!</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-lg bg-neutral-800 p-4 shadow-sm border border-neutral-700">
              <div className="text-sm text-neutral-300">Low stock</div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-2xl font-semibold text-white">{lowCount}</div>
                <div className="text-xs text-neutral-400">Products</div>
              </div>
            </div>

            <div className="rounded-lg bg-neutral-800 p-4 shadow-sm border border-neutral-700">
              <div className="text-sm text-neutral-300">Recent orders</div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-2xl font-semibold text-white">{recentCount}</div>
                <div className="text-xs text-neutral-400">Last 30</div>
              </div>
            </div>

            <div className="rounded-lg bg-neutral-800 p-4 shadow-sm border border-neutral-700">
              <div className="text-sm text-neutral-300">Recent sales</div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-2xl font-semibold text-white">${totalRecentSales.toFixed(2)}</div>
                <div className="text-xs text-neutral-400">Total</div>
              </div>
            </div>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg bg-neutral-900 p-4 border border-neutral-800 shadow">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-neutral-100">Low Stock Products</h2>
                <div className="text-sm text-neutral-400">{lowCount} items</div>
              </div>

              {(!lowStockProducts || lowStockProducts.length === 0) ? (
                <div className="text-sm text-neutral-400">No low-stock products.</div>
              ) : (
                <ul className="divide-y divide-neutral-800 no-scrollbar">
                  {lowStockProducts.map((p: any) => (
                    <li key={p.id} className="flex items-center justify-between py-3">
                      <div>
                        <div className="font-medium text-neutral-100">{p.name}</div>
                        <div className="text-sm text-neutral-400">Stock: {p.stock_quantity}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${p.stock_quantity > 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                          {p.stock_quantity > 0 ? 'In stock' : 'Out of stock'}
                        </span>
                        <Link href={`/products/${p.id}`}>
                          <Button size="sm">View</Button>
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg bg-neutral-900 p-4 border border-neutral-800 shadow">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-neutral-100">Recent Orders</h2>
                <div className="text-sm text-neutral-400">{recentCount} orders</div>
              </div>

              {(!recentOrders || recentOrders.length === 0) ? (
                <div className="text-sm text-neutral-400">No recent orders.</div>
              ) : (
                <ul className="divide-y divide-neutral-800 max-h-[480px] overflow-y-auto no-scrollbar">
                  {recentOrders.map((o: any) => (
                    <li key={o.id} className="flex items-center justify-between py-3">
                      <div>
                        <div className="font-medium text-neutral-100">Order #{o.id}</div>
                        <div className="text-sm text-neutral-400">Total: ${Number(o.total).toFixed(2)}</div>
                      </div>
                      <div className="text-sm text-neutral-400">{new Date(o.created_at).toLocaleString()}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </AppSidebarLayout>
    )
  }