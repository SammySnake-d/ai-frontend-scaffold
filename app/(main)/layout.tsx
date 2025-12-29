'use client';

// import { AppSidebar } from "@/components/layout/sidebar"
// import { SiteHeader } from "@/components/layout/header"

/**
 * 主应用布局示例
 *
 * 推荐模式：
 * - 使用 SidebarProvider 管理侧边栏状态
 * - Header 和 Sidebar 组件放在 components/layout/
 * - 可以在此处添加全局 Context Provider
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* <AppSidebar /> */}
      <aside className="bg-muted/40 w-64 border-r p-4">
        <div className="font-semibold">Sidebar</div>
        <p className="text-muted-foreground mt-2 text-xs">实现 components/layout/sidebar.tsx</p>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* <SiteHeader /> */}
        <header className="flex h-14 items-center border-b px-6">
          <span className="text-muted-foreground text-sm">实现 components/layout/header.tsx</span>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
