'use client';

import PublicRoute from '@/components/auth/PublicRoute';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublicRoute>
      <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-neutral-50 dark:bg-zinc-950">
        <div className="w-full max-w-md space-y-8">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-3xl font-extrabold tracking-tighter text-neutral-900 uppercase">
              Veda <span className="text-orange-600">Bharath</span>
            </h1>
          </div>
          {children}
        </div>
      </div>
    </PublicRoute>
  );
}
