import { Suspense } from 'react';
import { LoginPage } from '@/components/auth/login-page';

/**
 * 登录页面示例
 * 使用 Suspense 包裹以支持 useSearchParams
 */
export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
