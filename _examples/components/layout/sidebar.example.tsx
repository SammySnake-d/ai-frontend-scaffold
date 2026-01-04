'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Home,
  Settings,
  FileText,
  LogOut,
  ChevronDown,
  UserRound,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Users,
  BarChart,
} from 'lucide-react';
import { useUser } from '@/contexts/user-context';

/**
 * 导航数据配置
 * 可根据项目需求自定义
 */
const navigationData = {
  // 主导航
  navMain: [
    { title: '首页', url: '/home', icon: Home },
    { title: '仪表盘', url: '/dashboard', icon: LayoutDashboard },
    { title: '数据分析', url: '/analytics', icon: BarChart },
  ],
  // 管理员导航（可选）
  admin: [
    { title: '用户管理', url: '/admin/users', icon: Users },
    { title: '系统设置', url: '/admin/settings', icon: Settings },
  ],
  // 文档导航
  document: [{ title: '使用文档', url: '/docs', icon: FileText }],
};

/**
 * 应用侧边栏组件示例
 *
 * 特点：
 * - 可折叠/展开
 * - 用户信息下拉菜单
 * - 分组导航
 * - 登出确认对话框
 * - 响应式设计
 *
 * @example
 * ```tsx
 * <AppSidebar />
 * ```
 */
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { toggleSidebar, state, isMobile, setOpenMobile } = useSidebar();
  const { user, logout } = useUser();
  const [showLogoutDialog, setShowLogoutDialog] = React.useState(false);
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // 移动端关闭侧边栏
  const handleCloseSidebar = React.useCallback(() => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [isMobile, setOpenMobile]);

  // 处理登出
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      setShowLogoutDialog(false);
    } catch (error) {
      toast.error('登出失败', {
        description: error instanceof Error ? error.message : '登出时发生错误，请重试',
      });
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <Sidebar collapsible="icon" {...props} className="border-border/40 relative border-r px-2">
        {/* 折叠/展开按钮 */}
        <Button
          onClick={toggleSidebar}
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:bg-background absolute top-1/2 -right-6 hidden h-4 w-2 md:flex"
        >
          {state === 'expanded' ? (
            <ChevronLeft className="size-6" />
          ) : (
            <ChevronRight className="size-6" />
          )}
        </Button>

        {/* 用户信息头部 */}
        <SidebarHeader className="py-4 md:-ml-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="hover:bg-accent flex h-12 group-data-[collapsible=icon]:ml-2"
              >
                <Avatar className="size-6 rounded">
                  <AvatarImage src={user?.avatar_url} alt={user?.nickname} />
                  <AvatarFallback className="bg-muted rounded text-sm">
                    {user?.nickname?.charAt(0)?.toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col items-start text-left group-data-[collapsible=icon]:hidden">
                  <span className="ml-2 w-full truncate text-left text-xs font-medium">
                    {user?.nickname || user?.username || 'Unknown User'}
                  </span>
                  <span className="text-muted-foreground/100 ml-2 w-full truncate text-left text-[11px] font-medium">
                    {user?.email || 'user@example.com'}
                  </span>
                </div>
                <ChevronDown className="text-muted-foreground ml-auto size-4 group-data-[collapsible=icon]:hidden" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className={isMobile || state === 'collapsed' ? 'z-[200] ml-1 w-68' : 'z-[200] w-64'}
              align="start"
              side={isMobile || state === 'collapsed' ? 'bottom' : 'right'}
              sideOffset={4}
            >
              <DropdownMenuLabel>
                <div className="mb-4 flex flex-col items-center gap-1 pt-4">
                  <Avatar className="size-14 rounded-full">
                    <AvatarImage src={user?.avatar_url} alt={user?.nickname} />
                    <AvatarFallback className="bg-muted rounded-full text-lg">
                      {user?.nickname?.charAt(0)?.toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="mt-2 truncate text-base font-semibold">
                    {user?.nickname || user?.username || 'Unknown User'}
                  </span>
                  <span className="font-base text-muted-foreground text-xs">
                    {user?.email || 'user@example.com'}
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => {
                  router.push('/settings/profile');
                  handleCloseSidebar();
                }}
              >
                <UserRound className="mr-2 size-4" />
                <span>我的资料</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  router.push('/settings');
                  handleCloseSidebar();
                }}
              >
                <Settings className="mr-2 size-4" />
                <span>设置</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem
                className="text-destructive hover:bg-destructive/50"
                onClick={() => setShowLogoutDialog(true)}
              >
                <LogOut className="text-destructive mr-2 size-4" />
                <span>退出登录</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarHeader>

        <SidebarContent>
          {/* 主导航 */}
          <SidebarGroup className="py-0">
            <SidebarGroupContent className="py-1">
              <SidebarMenu className="gap-1">
                {navigationData.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={pathname === item.url}
                      asChild
                    >
                      <Link href={item.url} onClick={handleCloseSidebar}>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* 管理员导航（根据权限显示） */}
          {user?.is_admin && (
            <SidebarGroup className="py-0 pt-4">
              <SidebarGroupLabel className="text-muted-foreground text-xs font-normal">
                管理
              </SidebarGroupLabel>
              <SidebarGroupContent className="py-1">
                <SidebarMenu className="gap-1">
                  {navigationData.admin.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        tooltip={item.title}
                        isActive={pathname === item.url}
                        asChild
                      >
                        <Link href={item.url} onClick={handleCloseSidebar}>
                          {item.icon && <item.icon />}
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* 文档导航 */}
          <SidebarGroup className="py-0 pt-4">
            <SidebarGroupLabel className="text-muted-foreground text-xs font-normal">
              文档
            </SidebarGroupLabel>
            <SidebarGroupContent className="py-1">
              <SidebarMenu className="gap-1">
                {navigationData.document.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton tooltip={item.title} asChild>
                      <Link href={item.url} onClick={handleCloseSidebar}>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      {/* 登出确认对话框 */}
      <AlertDialog
        open={showLogoutDialog}
        onOpenChange={(open) => !isLoggingOut && setShowLogoutDialog(open)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认登出</AlertDialogTitle>
            <AlertDialogDescription>
              {isLoggingOut ? '正在登出，请稍候...' : '您确定要登出当前账户吗？'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoggingOut}>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut && <Spinner className="mr-2" />}
              {isLoggingOut ? '登出中...' : '确认登出'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
