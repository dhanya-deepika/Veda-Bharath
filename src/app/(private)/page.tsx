'use client';

import { ProductList } from '@/components/product/ProductList';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-neutral-50 border-b">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-neutral-900">
            Timeless Traditions, <br />
            <span className="text-orange-600">Modern Living.</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover a curated collection of authentic Indian products. From wellness to fashion, 
            bringing the essence of heritage to your doorstep.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 bg-neutral-900">
              Explore Collection
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              New Arrivals
            </Button>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-neutral-500">Handpicked items for your daily needs.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-neutral-500">Sort by:</span>
              <Button variant="ghost" size="sm" className="font-semibold">
                Popularity
              </Button>
            </div>
          </div>

          <ProductList />
        </div>
      </section>
    </main>
  );
}
