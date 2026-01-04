'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Bell, Plus, Settings, Search, Moon, Sun } from 'lucide-react';
import { useUser } from '@/contexts/user-context';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';

/**
 * 站点头部组件示例
 *
 * 特点：
 * - 响应式设计（移动端/桌面端）
 * - 搜索框（支持快捷键）
 * - 主题切换
 * - 通知和设置入口
 * - 可关闭的公告横幅
 *
 * @example
 * ```tsx
 * <SiteHeader />
 * ```
 */
export function SiteHeader() {
  const { user } = useUser();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [_searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex w-full flex-col">
      <AppBanner />
      <header className="bg-background flex h-(--header-height) shrink-0 items-center px-4 md:px-0">
        {/* 移动端头部 */}
        <div className="flex w-full items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <span className="max-w-[120px] truncate text-sm font-medium">
              {user?.nickname || user?.username || 'Guest'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-[18px]" />
              <span className="sr-only">搜索</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
            >
              <Bell className="size-[18px]" />
              <span className="sr-only">通知</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
              onClick={() => router.push('/settings')}
            >
              <Settings className="size-[18px]" />
              <span className="sr-only">设置</span>
            </Button>
          </div>
        </div>

        {/* 桌面端头部 */}
        <div className="mx-auto hidden w-full max-w-[1320px] items-center gap-4 px-12 md:flex">
          {/* 搜索框 */}
          <div className="relative w-64 cursor-pointer" onClick={() => setSearchOpen(true)}>
            <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <div className="bg-muted/100 text-muted-foreground flex h-8 items-center rounded-md border-none pr-3 pl-10 text-sm">
              <span>搜索</span>
              <kbd className="bg-muted text-muted-foreground pointer-events-none ml-auto inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>

          {/* 右侧操作区 */}
          <div className="ml-auto flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
            >
              <Bell className="size-[18px]" />
              <span className="sr-only">通知</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
              onClick={() => router.push('/settings')}
            >
              <Settings className="size-[18px]" />
              <span className="sr-only">设置</span>
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 mx-1 size-7 rounded-full"
              onClick={() => router.push('/create')}
            >
              <Plus className="size-4" />
              <span className="sr-only">新建</span>
            </Button>

            {/* 主题切换 */}
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground size-9"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun className="size-[18px]" />
                ) : (
                  <Moon className="size-[18px]" />
                )
              ) : (
                <Moon className="size-[18px]" />
              )}
              <span className="sr-only">主题切换</span>
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}

/**
 * 应用公告横幅组件
 * 可关闭，关闭状态会保存到 localStorage
 */
function AppBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const bannerKey = 'app-banner-dismissed';

  useEffect(() => {
    const dismissed = localStorage.getItem(bannerKey);
    if (!dismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(bannerKey, 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="bg-muted/50 relative flex w-full items-center justify-center overflow-hidden"
        >
          <div className="text-muted-foreground flex w-full items-center justify-center px-4 py-2 text-xs font-medium md:text-[13px]">
            <p>
              <span className="text-foreground">这是一条公告信息</span>
              <a
                href="#"
                target="_blank"
                className="hover:text-foreground ml-2 underline underline-offset-4"
              >
                查看详情
              </a>
            </p>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 size-6 -translate-y-1/2"
              onClick={handleDismiss}
            >
              <span className="sr-only">关闭</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
