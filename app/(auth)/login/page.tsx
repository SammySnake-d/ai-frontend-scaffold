'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { sanitizeRedirectPath } from '@/lib/utils/sanitize-redirect-path';

function LoginContent() {
  const searchParams = useSearchParams();
  const _callbackUrl = sanitizeRedirectPath({ value: searchParams.get('callbackUrl') });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold">Login</h1>
    </main>
  );
}

/**
 * 登录页面
 * 参考示例: _examples/app/(auth)/login/page.example.tsx
 */
export default function LoginPage() {
  return (
    <Suspense
      fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}
    >
      <LoginContent />
    </Suspense>
  );
}
