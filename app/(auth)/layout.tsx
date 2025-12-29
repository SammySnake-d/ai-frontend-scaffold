/**
 * 认证页面布局
 *
 * 认证相关页面（登录、注册、回调等）使用独立布局，
 * 不包含主应用的 Sidebar/Header。
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-background min-h-screen">{children}</div>;
}
