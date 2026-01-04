/**
 * Dashboard Header 示例
 * 包含 logo、导航链接、主题切换
 */

'use client';

import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { navLinks } from '../data';

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between">
      <div className="text-primary text-xl font-black tracking-wide uppercase">2FA.CX</div>

      <nav className="hidden flex-1 items-center justify-center gap-8 md:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-1">
        <ThemeToggle />
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Language</span>
        </Button>
      </div>
    </header>
  );
}
