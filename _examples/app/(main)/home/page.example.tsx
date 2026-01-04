/**
 * 主页/仪表板示例
 *
 * 路由: /home
 * 这是登录后的默认页面
 */
export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold">欢迎回来</h1>
        <p className="text-muted-foreground">这是主应用区域的首页示例</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="总用户数" value="1,234" />
        <StatCard title="活跃用户" value="567" />
        <StatCard title="今日订单" value="89" />
        <StatCard title="收入" value="¥12,345" />
      </div>

      {/* 更多内容区域 */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">最近活动</h2>
          <p className="text-muted-foreground mt-2 text-sm">暂无数据</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">快捷操作</h2>
          <p className="text-muted-foreground mt-2 text-sm">暂无数据</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="text-muted-foreground text-sm font-medium">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
