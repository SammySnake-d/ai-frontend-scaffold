'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { motion, useAnimation } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SquareArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * 服务条款内容
 */
const termsSections = [
  {
    value: 'usage',
    title: '使用条款',
    content: '使用本服务即表示您同意遵守所有适用的法律法规。',
  },
  {
    value: 'privacy',
    title: '隐私保护',
    content: '我们重视您的隐私，不会将您的个人信息出售给第三方。',
  },
];

/**
 * 隐私政策内容
 */
const privacySections = [
  {
    value: 'collection',
    title: '信息收集',
    content: '我们收集您提供的基本信息以提供服务。',
  },
  {
    value: 'usage',
    title: '信息使用',
    content: '收集的信息仅用于改善服务体验。',
  },
];

/**
 * 登录表单组件示例
 *
 * 特点：
 * - OAuth 登录支持
 * - 服务条款和隐私政策确认
 * - 加载状态处理
 * - 动画反馈效果
 *
 * @example
 * ```tsx
 * <LoginForm />
 * ```
 */
export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);
  const controls = useAnimation();

  // 从 localStorage 恢复同意状态
  useEffect(() => {
    const agreed = localStorage.getItem('loginPromptAgreed') === 'true';
    if (agreed) {
      setHasAgreed(true);
    }
  }, []);

  // 处理同意状态变化
  const handleAgreementChange = (checked: boolean | string) => {
    const isChecked = checked === true;
    setHasAgreed(isChecked);
    if (isChecked) {
      localStorage.setItem('loginPromptAgreed', 'true');
    } else {
      localStorage.removeItem('loginPromptAgreed');
    }
  };

  // 处理登录
  const handleLogin = async () => {
    if (!hasAgreed) {
      toast.error('请先阅读并勾选服务条款和隐私政策');
      // 抖动动画提示
      controls.start({
        x: [0, -4, 4, -4, 4, 0],
        color: ['#ef4444', 'inherit'],
        transition: { duration: 0.5 },
      });
      return;
    }

    setIsLoading(true);
    try {
      // TODO: 替换为实际的登录逻辑
      // await services.auth.initiateLogin()
      console.log('Initiating login...');
    } catch (error) {
      setIsLoading(false);
      console.error('Login error:', error);
      const message = error instanceof Error ? error.message : '登录失败，请重试';
      toast.error(message, {
        duration: 5000,
        description:
          error instanceof Error && error.name === 'NetworkError'
            ? '请确认后端服务已启动'
            : undefined,
      });
    }
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="mx-4 grid gap-4">
        <Button
          variant="default"
          type="button"
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20 hover:shadow-primary/30 h-9 w-full rounded-full text-sm font-bold tracking-wide shadow-lg transition-all active:scale-95"
          onClick={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <Spinner className="mr-2" />
          ) : (
            <SquareArrowUpRight className="mr-2 h-4 w-4" />
          )}
          {isLoading ? '正在跳转...' : '使用 OAuth 登录'}
        </Button>
      </div>

      {/* 服务条款和隐私政策确认 */}
      <motion.div animate={controls} className="flex items-center justify-center space-x-2 px-4">
        <Checkbox id="terms" checked={hasAgreed} onCheckedChange={handleAgreementChange} />
        <label
          htmlFor="terms"
          className="text-muted-foreground cursor-pointer text-xs leading-none text-balance opacity-75 transition-opacity peer-disabled:cursor-not-allowed peer-disabled:opacity-70 hover:opacity-100"
        >
          我已阅读并同意{' '}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="hover:text-foreground underline underline-offset-4"
                onClick={(e) => e.stopPropagation()}
              >
                服务条款
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>服务条款</DialogTitle>
                <DialogDescription>请仔细阅读以下条款，使用本服务即表示您接受。</DialogDescription>
              </DialogHeader>
              <Accordion type="single" collapsible className="w-full">
                {termsSections.map((section) => (
                  <AccordionItem key={section.value} value={section.value}>
                    <AccordionTrigger>{section.title}</AccordionTrigger>
                    <AccordionContent>{section.content}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </DialogContent>
          </Dialog>{' '}
          及{' '}
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="hover:text-foreground underline underline-offset-4"
                onClick={(e) => e.stopPropagation()}
              >
                隐私政策
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>隐私政策</DialogTitle>
                <DialogDescription>
                  我们重视您的隐私，以下说明信息如何收集与使用。
                </DialogDescription>
              </DialogHeader>
              <Accordion type="single" collapsible className="w-full">
                {privacySections.map((section) => (
                  <AccordionItem key={section.value} value={section.value}>
                    <AccordionTrigger>{section.title}</AccordionTrigger>
                    <AccordionContent>{section.content}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </DialogContent>
          </Dialog>
        </label>
      </motion.div>
    </div>
  );
}
