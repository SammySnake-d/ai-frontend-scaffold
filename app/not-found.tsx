/**
 * 404 页面占位
 * 参考 _examples/app/not-found.example.tsx 实现实际内容
 */

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground mt-2">页面未找到</p>
      <Link href="/" className="text-primary mt-4 underline">
        返回首页
      </Link>
    </main>
  );
}
