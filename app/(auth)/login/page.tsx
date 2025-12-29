'use client';

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';

function sanitizeRedirectPath(value: string | null): string {
  if (!value) {
    return '/';
  }

  if (!value.startsWith('/')) {
    return '/';
  }

  if (value.startsWith('//')) {
    return '/';
  }

  return value;
}

/**
 * 登录页面（示例）
 *
 * 这是一个最小化的登录页面示例，展示：
 * - 如何获取回调 URL
 * - 如何触发登录流程
 *
 * 实际项目中，你需要根据 AUTH_MODE 实现具体的登录逻辑：
 * - cookie-session: 重定向到后端 OAuth 登录
 * - access-token: 显示登录表单，调用登录 API
 */
export default function LoginPage() {
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeRedirectPath(searchParams.get('callbackUrl'));

  // 示例：OAuth 登录（cookie-session 模式）
  const handleOAuthLogin = () => {
    // 重定向到后端 OAuth 登录端点
    window.location.href = `/api/v1/auth/login?callback_url=${encodeURIComponent(callbackUrl)}`;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="mx-auto w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">登录</h1>
          <p className="text-muted-foreground mt-2 text-sm">登录后将跳转到：{callbackUrl}</p>
        </div>

        <div className="space-y-4">
          {/* OAuth 登录按钮（示例） */}
          <Button className="w-full" onClick={handleOAuthLogin}>
            <LogIn className="mr-2 h-4 w-4" />
            使用 OAuth 登录
          </Button>

          {/* 
            TODO: 根据 AUTH_MODE 实现具体登录逻辑
            
            access-token 模式示例：
            <LoginForm onSuccess={() => router.push(callbackUrl)} />
          */}
        </div>

        <p className="text-muted-foreground text-center text-xs">
          这是一个示例登录页面，请根据实际需求实现登录逻辑
        </p>
      </div>
    </main>
  );
}
