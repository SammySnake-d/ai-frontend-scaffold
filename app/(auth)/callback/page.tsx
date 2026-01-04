'use client';

import { Suspense } from 'react';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { sanitizeRedirectPath } from '@/lib/utils/sanitize-redirect-path';

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');
      const redirectUrl = sanitizeRedirectPath({
        value: sessionStorage.getItem('redirect_after_login'),
      });

      if (error) {
        console.error('OAuth error:', error);
        router.push(`/login?error=${encodeURIComponent(error)}`);
        return;
      }

      if (code) {
        // access-token 模式：用 code 换取 token
        // const response = await services.auth.exchangeCode({ code });
        // setAccessToken(response.access_token);
      }

      sessionStorage.removeItem('redirect_after_login');
      router.push(redirectUrl);
    };

    handleCallback();
  }, [router, searchParams]);

  return (
    <div className="text-center">
      <Loader2 className="text-primary mx-auto h-8 w-8 animate-spin" />
      <p className="text-muted-foreground mt-4 text-sm">正在处理登录...</p>
    </div>
  );
}

/**
 * OAuth 回调页面
 */
export default function CallbackPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <Suspense
        fallback={
          <div className="text-center">
            <Loader2 className="text-primary mx-auto h-8 w-8 animate-spin" />
          </div>
        }
      >
        <CallbackContent />
      </Suspense>
    </main>
  );
}
