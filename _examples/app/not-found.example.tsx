'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * 404 Not Found 页面示例
 * 当用户访问不存在的页面时显示
 *
 * 特点：
 * - 优雅的动画效果
 * - 清晰的错误提示
 * - 提供返回上一页和首页的操作
 */
export default function NotFound() {
  const router = useRouter();

  return (
    <div className="bg-background selection:bg-primary/20 relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-primary/20 absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full opacity-20 blur-[120px]" />
      </div>

      <div className="z-10 container flex flex-col items-center px-6 text-center">
        {/* 404 大标题 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mb-6"
        >
          <h1 className="from-foreground/10 to-foreground/5 bg-gradient-to-b bg-clip-text text-[12rem] leading-none font-bold tracking-tighter text-transparent select-none md:text-[16rem]">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-foreground/80 text-2xl font-medium tracking-[0.2em] uppercase">
              Page Not Found
            </span>
          </div>
        </motion.div>

        {/* 描述和操作按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-8"
        >
          <p className="text-muted-foreground mx-auto max-w-[400px] text-sm leading-relaxed">
            抱歉，您访问的页面不存在。
            <br />
            请检查路径或返回首页。
          </p>

          <div className="flex justify-center gap-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => router.back()}
              className="border-foreground/10 hover:bg-foreground/10 w-24 rounded-full text-xs transition-all duration-300"
            >
              <ArrowLeft className="size-3 opacity-70" />
              上一页
            </Button>

            <Link href="/">
              <Button
                variant="default"
                size="sm"
                className="hover:bg-primary/80 w-24 rounded-full text-xs transition-all duration-300"
              >
                <Home className="size-3" />
                首页
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* 底部错误码 */}
      <div className="text-muted-foreground/30 absolute bottom-8 font-mono text-xs">
        ERR_HTTP_NOT_FOUND
      </div>
    </div>
  );
}
