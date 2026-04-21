'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, ShieldCheck, Wallet, ArrowRight, History, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function PaymentPage() {
  const [loading, setLoading] = useState(false);

  const handleAddCard = () => {
    toast.success('Payment method integration will be available soon');
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Payments & Billing</h1>
          <p className="text-neutral-500">Manage your payment methods and view your billing history.</p>
        </div>
        <Button className="bg-neutral-900 text-white hover:bg-neutral-800 gap-2">
          <Plus className="h-4 w-4" />
          Add Payment Method
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment Methods */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle className="text-xl">Saved Cards</CardTitle>
              <CardDescription>Select a default payment method for your purchases.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-5 border rounded-2xl border-orange-200 bg-orange-50/30 group cursor-pointer transition-all hover:bg-orange-50/50">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-16 rounded-lg bg-white shadow-sm flex items-center justify-center border font-bold text-neutral-800">
                    VISA
                  </div>
                  <div>
                    <p className="font-semibold">•••• •••• •••• 4242</p>
                    <p className="text-sm text-neutral-500">Default • Expires 12/28</p>
                  </div>
                </div>
                <div className="h-5 w-5 rounded-full bg-orange-600 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
              </div>

              <div className="flex items-center justify-between p-5 border rounded-2xl border-neutral-100 bg-white group cursor-pointer transition-all hover:bg-neutral-50">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-16 rounded-lg bg-neutral-900 flex items-center justify-center border font-bold text-white text-xs">
                    MASTER
                  </div>
                  <div>
                    <p className="font-semibold">•••• •••• •••• 5555</p>
                    <p className="text-sm text-neutral-500">Expires 05/26</p>
                  </div>
                </div>
                <div className="h-5 w-5 rounded-full border border-neutral-300" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl">Billing History</CardTitle>
                <CardDescription>Download invoices and view recent transactions.</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <History className="h-4 w-4" />
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border border-neutral-100">
                <table className="w-full text-sm text-left">
                  <thead className="bg-neutral-50 text-neutral-500 uppercase text-[10px] font-bold tracking-wider">
                    <tr>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Invoices</th>
                      <th className="px-6 py-3">Amount</th>
                      <th className="px-6 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {[
                      { date: 'Apr 12, 2026', id: '#INV-4829', amount: '$120.00' },
                      { date: 'Mar 05, 2026', id: '#INV-3921', amount: '$45.00' },
                      { date: 'Feb 18, 2026', id: '#INV-2104', amount: '$89.00' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-neutral-50 transition-colors">
                        <td className="px-6 py-4 font-medium">{row.date}</td>
                        <td className="px-6 py-4 text-neutral-500">{row.id}</td>
                        <td className="px-6 py-4 font-semibold">{row.amount}</td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="link" className="text-orange-600 p-0 h-auto">Download</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Summary / Upsell */}
        <div className="space-y-6">
          <Card className="border-neutral-900 bg-neutral-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Wallet className="h-32 w-32" />
            </div>
            <CardHeader>
              <CardTitle className="text-lg">Wallet Balance</CardTitle>
              <CardDescription className="text-neutral-400">Total available credit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black mb-2">$340.50</div>
              <p className="text-xs text-neutral-400">Can be used for your next purchase</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-white text-black hover:bg-neutral-200">Refill Wallet</Button>
            </CardFooter>
          </Card>

          <Card className="border-neutral-200 bg-neutral-50/50">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Secure Payment</span>
              </div>
              <CardTitle className="text-base">Trust & Privacy</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-500 leading-relaxed">
              We use 256-bit encryption to protect your financial data. Your sensitive card details are never stored on our servers.
            </CardContent>
            <CardFooter>
              <Button variant="link" className="text-neutral-900 p-0 h-auto text-xs gap-1">
                Learn more about our security <ArrowRight className="h-3 w-3" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
