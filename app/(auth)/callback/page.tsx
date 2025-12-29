'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { sanitizeRedirectPath } from '@/lib/utils/sanitize-redirect-path';

/**
 * OAuth 回调页面（示例）
 *
 * 这是一个最小化的 OAuth 回调页面示例，展示：
 * - 如何处理 OAuth 回调
 * - 如何重定向到原始页面
 *
 * 实际项目中，你需要根据 AUTH_MODE 实现具体的回调逻辑：
 * - cookie-session: 后端已设置 Cookie，直接重定向
 * - access-token: 用 code 换取 token，存储后重定向
 */
export default function CallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      // 获取回调参数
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

      // cookie-session 模式：后端已设置 Cookie，直接重定向
      sessionStorage.removeItem('redirect_after_login');
      router.push(redirectUrl);
    };

    handleCallback();
  }, [router, searchParams]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <Loader2 className="text-primary mx-auto h-8 w-8 animate-spin" />
        <p className="text-muted-foreground mt-4 text-sm">正在处理登录...</p>
      </div>
    </main>
  );
}
