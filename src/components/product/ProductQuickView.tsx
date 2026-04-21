'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Product } from '@/data/mockData';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, ShieldCheck, Truck } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';

interface ProductQuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickView({ product, open, onOpenChange }: ProductQuickViewProps) {
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 border-none rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 flex flex-col h-full bg-white">
            <DialogHeader className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-neutral-500">
                  {product.rating} (120 reviews)
                </span>
              </div>
              <DialogTitle className="text-2xl font-bold">{product.name}</DialogTitle>
              <p className="text-2xl font-bold text-orange-600 mt-2">
                ${product.price.toFixed(2)}
              </p>
            </DialogHeader>

            <Tabs defaultValue="details" className="flex-1">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="shipping">Shipping</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="text-sm text-neutral-600 leading-relaxed">
                {product.description}
                <ul className="mt-4 space-y-2">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-green-600" />
                    <span>100% Authentic Product</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-green-600" />
                    <span>Quality Tested</span>
                  </li>
                </ul>
              </TabsContent>
              <TabsContent value="shipping" className="text-sm text-neutral-600">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Truck className="h-5 w-5 text-neutral-400" />
                    <div>
                      <p className="font-semibold text-neutral-900">Standard Shipping</p>
                      <p>Delivery in 3-5 business days.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <ShieldCheck className="h-5 w-5 text-neutral-400" />
                    <div>
                      <p className="font-semibold text-neutral-900">Easy Returns</p>
                      <p>14-day money back guarantee.</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-8 space-y-3">
              <Button className="w-full gap-2 py-6 rounded-xl" onClick={handleAddToCart}>
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button variant="outline" className="w-full py-6 rounded-xl" onClick={() => onOpenChange(false)}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
