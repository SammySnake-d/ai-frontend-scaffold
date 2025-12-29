/**
 * 主页/仪表板示例
 *
 * 这是登录后的默认页面
 * 路由: /home
 */
export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">欢迎回来</h1>
        <p className="text-muted-foreground">这是主应用区域的首页示例</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* 示例卡片 */}
        <div className="bg-card rounded-lg border p-4">
          <div className="text-muted-foreground text-sm font-medium">总用户数</div>
          <div className="text-2xl font-bold">1,234</div>
        </div>
        <div className="bg-card rounded-lg border p-4">
          <div className="text-muted-foreground text-sm font-medium">活跃用户</div>
          <div className="text-2xl font-bold">567</div>
        </div>
      </div>
    </div>
  );
}
