'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'bash', className, ...props }: CodeBlockProps) {
  const [hasCopied, setHasCopied] = React.useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(code);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        'border-border/40 relative my-4 overflow-hidden rounded-xl border bg-[#1e1e1e] shadow-sm dark:bg-[#0d0d0d]',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-white/5 bg-[#1e1e1e] px-4 py-3 dark:bg-[#0d0d0d]">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full border border-[#e0443e]/50 bg-[#ff5f56]" />
          <div className="h-3 w-3 rounded-full border border-[#dea123]/50 bg-[#ffbd2e]" />
          <div className="h-3 w-3 rounded-full border border-[#1aab29]/50 bg-[#27c93f]" />
        </div>
        <button
          onClick={onCopy}
          className="text-muted-foreground transition-colors hover:text-white"
          aria-label={hasCopied ? 'Copied' : 'Copy code'}
        >
          {hasCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="overflow-x-auto bg-transparent p-4">
        <pre className="!m-0 !border-0 !bg-transparent !p-0 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-[#e0e0e0] shadow-none">
          <code
            className={cn(
              '!m-0 !border-0 !bg-transparent !p-0 font-mono shadow-none',
              language && `language-${language}`
            )}
          >
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
