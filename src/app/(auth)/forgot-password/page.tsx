'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { forgotPasswordApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { Mail, Phone, ArrowLeft, Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [identifier, setIdentifier] = useState('');

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) {
      toast.error('Please enter your email or phone number');
      return;
    }

    setLoading(true);
    try {
      await forgotPasswordApi({ identifier });
      toast.success('OTP sent successfully');
      router.push(`/verify-otp?identifier=${encodeURIComponent(identifier)}`);
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-zinc-200 shadow-xl dark:border-zinc-800 dark:bg-zinc-950/50 backdrop-blur-sm">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2 mb-2">
          <Link href="/login" className="text-zinc-500 hover:text-orange-600 transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <CardTitle className="text-2xl font-bold">Forgot Password</CardTitle>
        </div>
        <CardDescription>
          Enter your email or phone number and we&apos;ll send you an OTP to reset your password.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form onSubmit={handleRequestOtp} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="identifier">Email or Phone Number</Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                {identifier.match(/^\d+$/) ? (
                  <Phone className="h-4 w-4" />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
              </span>
              <Input
                id="identifier"
                placeholder="email@example.com or phone"
                type="text"
                className="pl-10"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>
          <Button 
            className="w-full bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-zinc-200" 
            type="submit" 
            disabled={loading}
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Send OTP'}
          </Button>
        </form>
      </CardContent>
      <CardFooter>
        <div className="text-center text-sm w-full">
          Remember your password?{' '}
          <Link href="/login" className="font-medium text-orange-600 hover:underline">
            Back to Login
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
