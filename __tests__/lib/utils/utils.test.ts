import { describe, it, expect } from 'vitest';
import { cn, formatDate, formatDateTime, sleep } from '@/lib/utils';

describe('cn (className merge)', () => {
  it('should merge class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('should handle conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
    expect(cn('foo', true && 'bar', 'baz')).toBe('foo bar baz');
  });

  it('should merge Tailwind classes correctly', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });
});

describe('formatDate', () => {
  it('should format date string', () => {
    const result = formatDate({ date: '2024-12-29' });
    expect(result).toMatch(/2024/);
    expect(result).toMatch(/12/);
    expect(result).toMatch(/29/);
  });

  it('should format Date object', () => {
    const result = formatDate({ date: new Date('2024-12-29') });
    expect(result).toMatch(/2024/);
  });

  it('should handle invalid date gracefully', () => {
    const result = formatDate({ date: 'invalid' });
    expect(result).toBe('invalid');
  });
});

describe('formatDateTime', () => {
  it('should format date with time', () => {
    const result = formatDateTime({ date: '2024-12-29T10:30:00' });
    expect(result).toMatch(/2024/);
    expect(result).toMatch(/10/);
    expect(result).toMatch(/30/);
  });
});

describe('sleep', () => {
  it('should delay execution', async () => {
    const start = Date.now();
    await sleep({ ms: 50 });
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(45); // 允许一点误差
  });
});
