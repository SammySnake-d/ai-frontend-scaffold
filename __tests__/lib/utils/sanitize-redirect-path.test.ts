import { describe, it, expect } from 'vitest';
import { sanitizeRedirectPath } from '@/lib/utils/sanitize-redirect-path';

describe('sanitizeRedirectPath', () => {
  it('should return "/" for null value', () => {
    expect(sanitizeRedirectPath({ value: null })).toBe('/');
  });

  it('should return "/" for empty string', () => {
    expect(sanitizeRedirectPath({ value: '' })).toBe('/');
  });

  it('should return "/" for paths not starting with "/"', () => {
    expect(sanitizeRedirectPath({ value: 'dashboard' })).toBe('/');
    expect(sanitizeRedirectPath({ value: 'https://evil.com' })).toBe('/');
    expect(sanitizeRedirectPath({ value: 'http://evil.com' })).toBe('/');
  });

  it('should return "/" for protocol-relative URLs (Open Redirect attack)', () => {
    expect(sanitizeRedirectPath({ value: '//evil.com' })).toBe('/');
    expect(sanitizeRedirectPath({ value: '//evil.com/path' })).toBe('/');
  });

  it('should return valid paths starting with "/"', () => {
    expect(sanitizeRedirectPath({ value: '/' })).toBe('/');
    expect(sanitizeRedirectPath({ value: '/dashboard' })).toBe('/dashboard');
    expect(sanitizeRedirectPath({ value: '/user/profile' })).toBe('/user/profile');
    expect(sanitizeRedirectPath({ value: '/search?q=test' })).toBe('/search?q=test');
  });
});
