import * as React from 'react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FileTextIcon } from 'lucide-react';

/**
 * 加载页面组件
 * 用于全屏加载状态展示
 *
 * @example
 * ```tsx
 * <LoadingPage text="加载中" badgeText="系统" />
 * ```
 */
export function LoadingPage({
  text = '加载中',
  badgeText = '系统',
}: {
  text?: string;
  badgeText?: string;
}) {
  return (
    <div className="bg-background/80 text-foreground absolute inset-0 z-50 flex items-center justify-center overflow-hidden font-sans backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8 px-4 text-center">
        <LoadingCard />

        <div className="flex w-full flex-col items-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative flex items-center justify-center gap-2"
          >
            <span className="text-foreground text-3xl font-bold tracking-tight">Your App</span>

            {badgeText && (
              <div className="absolute top-1/3 left-full ml-2 -translate-y-1/2">
                <Badge
                  variant="outline"
                  className="border-foreground/20 text-muted-foreground h-5 px-1.5 py-0 text-[10px] whitespace-nowrap"
                >
                  {badgeText}
                </Badge>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground flex w-full max-w-[200px] flex-col items-center justify-center gap-4 text-sm"
          >
            {/* 进度条动画 */}
            <div className="bg-muted relative h-1 w-full overflow-hidden rounded-full">
              <motion.div
                className="bg-primary absolute inset-y-0 left-0 h-full w-1/3 rounded-full"
                animate={{
                  x: ['-100%', '300%'],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>

            <span className="font-mono text-xs tracking-wider opacity-60">
              {text.toUpperCase()}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * 加载卡片动画组件
 */
function LoadingCard() {
  return (
    <div className="perspective-1200 group relative mx-auto aspect-[1.586] w-[240px]">
      <div
        className={cn(
          'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
          'pointer-events-none h-[120%] w-[120%] blur-[80px]',
          'bg-primary/10 transition-colors duration-1000'
        )}
      />

      <motion.div
        initial={{ rotateY: 0, rotateX: 0, y: 0 }}
        animate={{
          rotateY: [-10, 10, -10],
          rotateX: [4, -4, 4],
          y: [-6, 6, -6],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        <div
          className={cn(
            'absolute inset-0 rounded-2xl bg-[#1a1a1a]',
            'overflow-hidden border border-white/10 shadow-2xl backdrop-blur-xl'
          )}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-between p-6">
            <div className="flex items-start justify-between">
              <div className="relative flex h-8 w-11 items-center justify-center overflow-hidden rounded-md bg-[#d4d4d8] shadow-inner">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(0,0,0,0.1)_50%,transparent_100%)]" />
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div className="space-y-1.5">
                <div className="h-1.5 w-20 rounded-full bg-white/20" />
                <div className="h-1.5 w-12 rounded-full bg-white/20" />
              </div>
              <div className="font-serif text-xl font-bold tracking-widest text-white italic drop-shadow-md">
                Loading
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface LoadingStateProps extends React.ComponentProps<'div'> {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  iconSize?: 'sm' | 'md' | 'lg';
}

/**
 * 加载状态展示组件
 * 用于局部加载状态
 *
 * @example
 * ```tsx
 * <LoadingState title="加载中" description="正在获取数据..." />
 * ```
 */
export function LoadingState({
  title = '加载中',
  description = '正在获取数据...',
  icon: Icon = FileTextIcon,
  className,
  iconSize = 'md',
}: LoadingStateProps) {
  const iconSizes = { sm: 'size-8', md: 'size-10', lg: 'size-14' };
  const iconInnerSizes = { sm: 'size-4', md: 'size-5', lg: 'size-7' };

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div
        className={cn(
          'bg-muted mb-2 flex animate-pulse items-center justify-center rounded-full',
          iconSizes[iconSize]
        )}
      >
        <Icon className={cn('text-muted-foreground', iconInnerSizes[iconSize])} />
      </div>

      {title && <h3 className="mb-1 animate-pulse text-sm font-medium">{title}</h3>}

      {description && (
        <p className="text-muted-foreground max-w-md animate-pulse text-xs">{description}</p>
      )}
    </div>
  );
}

/**
 * 带边框的加载状态组件
 */
export function LoadingStateWithBorder(props: LoadingStateProps) {
  return (
    <div className="rounded-lg border border-dashed">
      <LoadingState {...props} />
    </div>
  );
}
