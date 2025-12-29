/**
 * API 配置
 */

/**
 * 获取 API 基础 URL
 * @returns API 基础 URL（空字符串表示同源）
 */
export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL || '';
}

/**
 * API 配置选项
 */
export const apiConfig = {
  /** 基础 URL（空字符串表示同源，通过 rewrites 代理） */
  baseURL: getApiBaseUrl(),
  /** 超时时间（毫秒） */
  timeout: 15000,
  /** 携带凭证（Cookie Session 模式需要） */
  withCredentials: true,
} as const;
