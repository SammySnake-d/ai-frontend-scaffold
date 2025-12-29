/**
 * 空状态组件示例
 *
 * 业务通用组件放在 components/common/ 下
 * 可按功能模块进一步分组：components/common/users/、components/common/orders/ 等
 */
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  /** 图标 */
  icon?: React.ReactNode;
  /** 标题 */
  title: string;
  /** 描述 */
  description?: string;
  /** 操作按钮 */
  action?: React.ReactNode;
  /** 自定义类名 */
  className?: string;
}

/**
 * 空状态展示组件
 *
 * @example
 * ```tsx
 * <EmptyState
 *   icon={<FileX className="h-12 w-12" />}
 *   title="暂无数据"
 *   description="当前没有任何记录"
 *   action={<Button>创建新记录</Button>}
 * />
 * ```
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      {icon && <div className="text-muted-foreground mb-4">{icon}</div>}
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="text-muted-foreground mt-2 max-w-sm text-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
