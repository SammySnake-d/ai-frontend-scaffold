/**
 * Dashboard 页面示例 - 2FA 工具页
 * 展示带 header、主卡片、侧边栏、浮动按钮的布局
 */

import { DashboardHeader } from './components/dashboard-header';
import { MainCard } from './components/main-card';
import { ContactSidebar } from './components/contact-sidebar';
import { FloatingActions } from './components/floating-actions';

export default function DashboardPage() {
  return (
    <div className="bg-background relative min-h-screen">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 lg:py-10">
        <div className="bg-card ring-border/60 rounded-2xl px-6 py-4 shadow-sm ring-1">
          <DashboardHeader />
        </div>

        <div className="bg-card ring-border/60 mt-8 rounded-2xl p-6 shadow-sm ring-1 md:p-10">
          <MainCard />
        </div>
      </div>

      <aside className="hidden lg:block">
        <ContactSidebar />
      </aside>

      <FloatingActions />
    </div>
  );
}
