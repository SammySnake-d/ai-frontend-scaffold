/**
 * Main Card 示例 - 2FA 验证码生成器
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function MainCard() {
  const [secretKey, setSecretKey] = useState('');
  const [verificationCode, setVerificationCode] = useState('');

  const handleGenerateCode = () => {
    if (!secretKey.trim()) {
      toast.error('请输入 2FA 密钥');
      return;
    }
    const mockCode = Math.floor(100000 + Math.random() * 900000).toString();
    setVerificationCode(mockCode);
    toast.success('验证码已生成');
  };

  const handleCopy = async () => {
    if (!verificationCode) {
      toast.error('没有可复制的验证码');
      return;
    }
    try {
      await navigator.clipboard.writeText(verificationCode);
      toast.success('验证码已复制');
    } catch {
      toast.error('复制失败');
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <label className="text-foreground mb-3 block text-sm font-bold">* 2FA 密钥</label>
        <textarea
          value={secretKey}
          onChange={(e) => setSecretKey(e.target.value)}
          placeholder="请输入您的 2FA 密钥..."
          className="border-border bg-secondary text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-40 w-full resize-none rounded-lg border p-4 text-sm focus:ring-1 focus:outline-none"
        />
        <Button
          onClick={handleGenerateCode}
          className="bg-primary text-primary-foreground hover:bg-primary-hover mt-4 rounded-lg px-6 py-2 text-sm font-medium shadow-sm"
        >
          生成验证码
        </Button>
      </div>

      <div className="border-border border-t pt-8">
        <label className="text-foreground mb-3 block text-sm font-bold">* 2FA 验证码</label>
        <textarea
          value={verificationCode}
          readOnly
          placeholder="验证码将在这里显示"
          className="border-border bg-secondary text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-40 w-full resize-none rounded-lg border p-4 text-sm focus:ring-1 focus:outline-none"
        />
        <Button
          onClick={handleCopy}
          className="bg-primary text-primary-foreground hover:bg-primary-hover mt-4 rounded-lg px-6 py-2 text-sm font-medium shadow-sm"
        >
          复制
        </Button>
      </div>

      <div className="border-border mt-8 border-t" />
    </div>
  );
}
