'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import AuthGuard from '@/components/auth/AuthGuard';
import { CartDrawer } from '@/components/cart/CartDrawer';

const Navbar = dynamic(() => import('@/components/layout/Navbar'), { ssr: false });
const Footer = dynamic(() => import('@/components/layout/Footer'), { ssr: false });

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col">
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
        <CartDrawer open={isCartOpen} onOpenChange={setIsCartOpen} />
      </div>
    </AuthGuard>
  );
}
