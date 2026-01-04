/**
 * Floating Actions 示例 - 左侧浮动按钮
 */

import { LayoutGrid, HeadphonesIcon } from 'lucide-react';

export function FloatingActions() {
  return (
    <div className="fixed top-1/2 left-4 z-50 flex -translate-y-1/2 flex-col gap-2">
      <button
        className="bg-card text-muted-foreground ring-border/60 flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-1 transition-transform hover:scale-105"
        aria-label="Menu"
      >
        <LayoutGrid className="h-4 w-4" />
      </button>
      <button
        className="bg-accent-pink ring-border/60 flex h-9 w-9 items-center justify-center rounded-full text-white shadow-md ring-1 transition-transform hover:scale-105"
        aria-label="Support"
      >
        <HeadphonesIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
