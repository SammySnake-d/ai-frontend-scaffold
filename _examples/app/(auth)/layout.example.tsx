/**
 * 认证页面布局示例
 *
 * 认证相关页面（登录、注册、回调等）使用独立布局，
 * 不包含主应用的 Sidebar/Header。
 *
 * 可选增强：
 * - 添加品牌 Logo
 * - 添加背景装饰
 * - 添加页脚链接
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background min-h-screen">
      {/* 可选：顶部 Logo */}
      {/* <div className="absolute top-8 left-8">
        <Logo />
      </div> */}

      {/* 主内容 */}
      {children}

      {/* 可选：页脚 */}
      {/* <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-muted-foreground">
        © 2024 Your Company
      </footer> */}
    </div>
  );
}
