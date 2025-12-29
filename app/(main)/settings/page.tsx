/**
 * 设置页面示例
 *
 * 路由: /settings
 * 可扩展为嵌套路由: /settings/profile, /settings/security 等
 */
export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">设置</h1>
        <p className="text-muted-foreground">管理您的账户设置和偏好</p>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">个人资料</h2>
          <p className="text-muted-foreground text-sm">更新您的个人信息</p>
        </div>

        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">安全设置</h2>
          <p className="text-muted-foreground text-sm">管理密码和两步验证</p>
        </div>

        <div className="rounded-lg border p-4">
          <h2 className="font-semibold">外观</h2>
          <p className="text-muted-foreground text-sm">自定义主题和显示偏好</p>
        </div>
      </div>
    </div>
  );
}
