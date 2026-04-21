'use client';

import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { useCartStore } from '@/store/cartStore';
import { formatOrderDate, getDeliveryEstimate } from '@/lib/dateUtils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronLeft, Lock } from 'lucide-react';
import Image from 'next/image';

export default function CheckoutPage() {
  const { items, getTotalPrice } = useCartStore();
  const total = getTotalPrice();
  const shipping = total > 50 ? 0 : 5.99;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button asChild>
          <Link href="/">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="container mx-auto px-4">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-black mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Shopping
        </Link>
        
        <h1 className="text-3xl font-extrabold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CheckoutForm />
            
            <section className="bg-white p-6 rounded-xl border border-neutral-200">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-neutral-400" />
                Payment Method
              </h2>
              <div className="p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center">
                <div className="h-12 w-12 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl">💳</span>
                </div>
                <p className="font-medium">Stripe Integration Ready</p>
                <p className="text-sm text-neutral-500 mt-1 max-w-xs">
                  Card data is handled securely via Stripe Elements. 
                  (No sensitive data is processed in this demo)
                </p>
                <Button className="mt-6 px-12" variant="outline">
                  Pay ${grandTotal.toFixed(2)}
                </Button>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden bg-neutral-100 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-sm font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-4 border-t mt-2">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100">
                <p className="text-xs text-orange-800 font-semibold mb-1">Estimated Delivery</p>
                <p className="text-sm text-orange-900 font-bold">{getDeliveryEstimate(new Date())}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
