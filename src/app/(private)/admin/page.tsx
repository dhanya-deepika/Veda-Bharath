'use client';

import { AdminProductTable } from '@/components/admin/ProductTable';
import { MOCK_PRODUCTS } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Plus, LayoutDashboard, Package, Users, BarChart } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden lg:flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold tracking-tight">Veda Admin</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-3 text-neutral-600">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="secondary" className="w-full justify-start gap-3">
            <Package className="h-4 w-4" />
            Products
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-neutral-600">
            <Users className="h-4 w-4" />
            Customers
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-neutral-600">
            <BarChart className="h-4 w-4" />
            Analytics
          </Button>
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3 px-2 py-3 rounded-lg bg-neutral-50">
            <div className="h-8 w-8 rounded-full bg-orange-600" />
            <div className="text-sm">
              <p className="font-bold">Admin User</p>
              <p className="text-xs text-neutral-500">Log out</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold">Products</h2>
            <p className="text-neutral-500">Manage your product catalog and stock levels.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </header>

        <section className="bg-white p-6 rounded-xl border border-neutral-200">
          <AdminProductTable data={MOCK_PRODUCTS} />
        </section>
      </main>
    </div>
  );
}
