'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code2, Layers, Moon, Shield, Sun, Zap } from 'lucide-react';

export default function HomePage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="bg-background relative flex min-h-screen flex-col items-center justify-center p-8">
      {/* 主题切换按钮 */}
      <div className="absolute top-4 right-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-muted-foreground hover:text-foreground"
        >
          {mounted && (theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />)}
          <span className="sr-only">切换主题</span>
        </Button>
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">AI Frontend Scaffold</h1>
        <p className="text-muted-foreground mb-8 text-lg">面向 AI 代码生成优化的通用前端脚手架</p>

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Code2 className="h-6 w-6" />}
            title="AI 友好"
            description="完整的规则体系，确保 AI 生成代码风格一致"
          />
          <FeatureCard
            icon={<Layers className="h-6 w-6" />}
            title="强约束目录"
            description="credit 风格的分层架构，减少 AI 随意发散"
          />
          <FeatureCard
            icon={<Shield className="h-6 w-6" />}
            title="可插拔鉴权"
            description="支持 Cookie Session / Token / JWT 等多种策略"
          />
          <FeatureCard
            icon={<Zap className="h-6 w-6" />}
            title="统一联调"
            description="基于 rewrites 的同源 API 访问，后端语言无关"
          />
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <a
              href="https://github.com/SammySnake-d/ai-frontend-scaffold"
              target="_blank"
              rel="noopener noreferrer"
            >
              开始使用
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="/docs" rel="noopener noreferrer">
              查看文档
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-card rounded-lg border p-6 text-left shadow-sm">
      <div className="text-primary mb-3">{icon}</div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
