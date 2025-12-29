/**
 * 清理重定向路径，防止 Open Redirect 攻击
 *
 * @param value - 待验证的路径
 * @returns 安全的重定向路径，不合法时返回 '/'
 *
 * @example
 * sanitizeRedirectPath({ value: '/dashboard' }) // '/dashboard'
 * sanitizeRedirectPath({ value: '//evil.com' }) // '/'
 * sanitizeRedirectPath({ value: 'https://evil.com' }) // '/'
 * sanitizeRedirectPath({ value: null }) // '/'
 */
export function sanitizeRedirectPath({ value }: { value: string | null }): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return '/';
  }
  return value;
}
