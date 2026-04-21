'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { verifyOtpApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, KeyRound } from 'lucide-react';

export default function VerifyOtpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const identifier = searchParams.get('identifier') || '';
  
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  useEffect(() => {
    if (!identifier) {
      router.push('/forgot-password');
    }
  }, [identifier, router]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length < 6) {
      toast.error('Please enter the full 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      await verifyOtpApi({ identifier, otp: otpString });
      toast.success('OTP verified successfully');
      router.push(`/reset-password?identifier=${encodeURIComponent(identifier)}&otp=${otpString}`);
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-zinc-200 shadow-xl dark:border-zinc-800 dark:bg-zinc-950/50 backdrop-blur-sm">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2 mb-2">
          <Link href="/forgot-password" className="text-zinc-500 hover:text-orange-600 transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <CardTitle className="text-2xl font-bold">Verify OTP</CardTitle>
        </div>
        <CardDescription>
          We&apos;ve sent a 6-digit code to <span className="font-medium text-zinc-900 dark:text-zinc-100">{identifier}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form onSubmit={handleVerify} className="grid gap-6">
          <div className="flex justify-between gap-2">
            {otp.map((digit, index) => (
              <Input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                className="w-12 h-14 text-center text-xl font-bold rounded-lg border-zinc-200 dark:border-zinc-800 focus:ring-orange-600 focus:border-orange-600"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                required
              />
            ))}
          </div>
          <Button 
            className="w-full bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-zinc-200" 
            type="submit" 
            disabled={loading}
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Verify Code'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="text-center text-sm w-full text-zinc-500">
          Didn&apos;t receive the code?{' '}
          <button className="font-medium text-orange-600 hover:underline">
            Resend OTP
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}
