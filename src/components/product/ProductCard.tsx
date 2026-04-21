'use client';

import Image from 'next/image';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/data/mockData';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';

import { ProductQuickView } from './ProductQuickView';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      description: 'You can view your items in the cart drawer.',
      action: {
        label: 'Undo',
        onClick: () => console.log('Undo add to cart'),
      },
    });
  };

  return (
    <Card className="overflow-hidden group transition-all hover:shadow-lg rounded-xl border-neutral-200">
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button 
            variant="secondary" 
            className="rounded-full shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            onClick={() => setQuickViewOpen(true)}
          >
            Quick View
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className="h-4 w-4 text-neutral-600" />
        </Button>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">
            {product.category}
          </p>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-semibold text-lg line-clamp-1 mb-2">{product.name}</h3>
        <p className="text-xl font-bold text-neutral-900">${product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 rounded-lg py-6" 
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4" />
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardFooter>
      
      <ProductQuickView 
        product={product} 
        open={quickViewOpen} 
        onOpenChange={setQuickViewOpen} 
      />
    </Card>
  );
}
