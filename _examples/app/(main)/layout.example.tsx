'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { AppSidebar } from '@/components/layout/sidebar';
import { SiteHeader } from '@/components/layout/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { UserProvider } from '@/contexts/user-context';

/**
 * 主布局组件
 * 包含侧边栏、头部和内容区域
 *
 * @example
 * ```tsx
 * <MainLayout>
 *   <YourPageContent />
 * </MainLayout>
 * ```
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <UserProvider>
      <SidebarProvider
        className="h-screen"
        style={
          {
            '--header-height': '60px',
          } as React.CSSProperties
        }
      >
        <AppSidebar />
        <SidebarInset className="flex h-screen min-w-0 flex-col">
          <SiteHeader />
          <div className="bg-background hide-scrollbar flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto">
            <div className="mx-auto w-full max-w-[1320px] min-w-0 px-12">
              <motion.div
                key={pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                }}
                className="w-full"
              >
                {children}
              </motion.div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </UserProvider>
  );
}
