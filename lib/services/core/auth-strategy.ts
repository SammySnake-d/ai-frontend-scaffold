/**
 * 鉴权策略配置
 *
 * 设计原则：
 * - 脚手架提供稳定的扩展点（接口 + 默认实现）
 * - 具体行为（登录路由、token 存储）可由项目配置/覆盖
 * - SSR 安全：不在模块级存储 token，通过注入的 getter 获取
 */

import { UnauthorizedError } from './errors';

// ==================== 类型定义 ====================

/**
 * 鉴权模式类型
 */
export type AuthMode = 'cookie-session' | 'access-token' | 'bff-refresh-cookie';

/**
 * 鉴权策略配置
 */
export interface AuthStrategyConfig {
  /** 鉴权模式 */
  mode: AuthMode;
  /** 登录页路径 */
  loginPath: string;
  /** 不触发跳转的路径前缀（如登录页、回调页） */
  ignorePaths: string[];
  /** 登录后重定向的 URL 参数名 */
  callbackUrlParam: string;
  /** 存储重定向地址的 sessionStorage key */
  redirectStorageKey: string;
  /** 是否携带 credentials（cookie-session 模式需要） */
  withCredentials: boolean;
  /** 获取 Access Token 的回调（access-token 模式） */
  getAccessToken?: () => string | null;
  /** 设置 Access Token 的回调（access-token 模式） */
  setAccessToken?: (token: string | null) => void;
  /** 刷新 Token 的回调（可选，用于自动续期） */
  refreshToken?: () => Promise<boolean>;
  /** 自定义登录 URL 构建器 */
  buildLoginUrl?: (config: {
    currentPath: string;
    loginPath: string;
    callbackUrlParam: string;
  }) => string;
}

/**
 * 401 处理结果
 */
export interface UnauthorizedResult {
  /** 是否应该重试原请求（刷新 token 成功后） */
  shouldRetry: boolean;
  /** 错误（如果不重试） */
  error?: UnauthorizedError;
}

// ==================== 默认配置 ====================

/**
 * 默认配置（可被项目覆盖）
 */
const defaultConfig: AuthStrategyConfig = {
  mode: 'cookie-session',
  loginPath: '/login',
  ignorePaths: ['/login', '/callback', '/register', '/forgot-password'],
  callbackUrlParam: 'callbackUrl',
  redirectStorageKey: 'redirect_after_login',
  withCredentials: true,
};

/**
 * 当前生效的配置
 */
let currentConfig: AuthStrategyConfig = { ...defaultConfig };

// ==================== 配置管理 ====================

/**
 * 获取鉴权模式（从环境变量或配置）
 */
export function getAuthMode(): AuthMode {
  // 优先使用配置
  if (currentConfig.mode) {
    return currentConfig.mode;
  }

  // 从环境变量读取
  const envMode = process.env.NEXT_PUBLIC_AUTH_MODE || process.env.AUTH_MODE;

  // 校验合法性
  const validModes: AuthMode[] = ['cookie-session', 'access-token', 'bff-refresh-cookie'];
  if (envMode && validModes.includes(envMode as AuthMode)) {
    return envMode as AuthMode;
  }

  // 默认值
  return 'cookie-session';
}

/**
 * 配置鉴权策略（项目初始化时调用）
 *
 * @example
 * ```typescript
 * // 在 app/layout.tsx 或 providers 中配置
 * configureAuthStrategy({
 *   mode: 'access-token',
 *   loginPath: '/auth/signin',
 *   getAccessToken: () => useAuthStore.getState().token,
 *   setAccessToken: (token) => useAuthStore.getState().setToken(token),
 * });
 * ```
 */
export function configureAuthStrategy(config: Partial<AuthStrategyConfig>): void {
  currentConfig = {
    ...defaultConfig,
    ...config,
    // 根据 mode 自动调整 withCredentials
    withCredentials:
      config.withCredentials ??
      (config.mode === 'cookie-session' || config.mode === 'bff-refresh-cookie'),
  };
}

/**
 * 获取当前配置
 */
export function getAuthConfig(): Readonly<AuthStrategyConfig> {
  return currentConfig;
}

/**
 * 重置为默认配置（主要用于测试）
 */
export function resetAuthConfig(): void {
  currentConfig = { ...defaultConfig };
}

// ==================== Token 管理（注入式） ====================

/**
 * 获取 Access Token
 * 通过注入的 getter 获取，避免模块级状态在 SSR 下的问题
 */
export function getAccessToken(): string | null {
  if (currentConfig.getAccessToken) {
    return currentConfig.getAccessToken();
  }
  return null;
}

/**
 * 设置 Access Token
 */
export function setAccessToken(token: string | null): void {
  if (currentConfig.setAccessToken) {
    currentConfig.setAccessToken(token);
  }
}

/**
 * 清除 Access Token
 */
export function clearAccessToken(): void {
  setAccessToken(null);
}

// ==================== 401 处理 ====================

/**
 * 检查是否在浏览器环境
 */
const isBrowser = typeof window !== 'undefined';

/**
 * 检查路径是否应该忽略（不触发登录跳转）
 */
function shouldIgnorePath(path: string): boolean {
  return currentConfig.ignorePaths.some((ignorePath) => path.startsWith(ignorePath));
}

/**
 * 构建登录 URL
 */
function buildLoginUrl(currentPath: string): string {
  // 使用自定义构建器
  if (currentConfig.buildLoginUrl) {
    return currentConfig.buildLoginUrl({
      currentPath,
      loginPath: currentConfig.loginPath,
      callbackUrlParam: currentConfig.callbackUrlParam,
    });
  }

  // 默认构建逻辑
  const loginUrl = new URL(currentConfig.loginPath, window.location.origin);
  loginUrl.searchParams.set(currentConfig.callbackUrlParam, currentPath);
  return loginUrl.toString();
}

/**
 * 执行登录跳转（仅客户端）
 */
function redirectToLogin(currentPath: string): void {
  if (!isBrowser) return;

  // 存储当前路径，登录后跳回
  sessionStorage.setItem(currentConfig.redirectStorageKey, currentPath);

  // 跳转到登录页
  window.location.href = buildLoginUrl(currentPath);
}

/**
 * 处理 401 未授权错误
 *
 * @returns Promise 始终 reject，调用方应该 catch 并处理
 */
export async function handleUnauthorized(currentPath?: string): Promise<never> {
  const config = currentConfig;
  const mode = getAuthMode();
  const path = currentPath || (isBrowser ? window.location.pathname + window.location.search : '/');

  // 服务端：直接抛错误，不做跳转
  if (!isBrowser) {
    throw new UnauthorizedError('未授权，请先登录');
  }

  // 如果当前已在登录相关页面，不重复跳转
  if (shouldIgnorePath(path)) {
    throw new UnauthorizedError('未授权，请先登录');
  }

  // 根据模式处理
  switch (mode) {
    case 'access-token':
      // 清除过期的 Token
      clearAccessToken();

      // 尝试刷新 Token
      if (config.refreshToken) {
        try {
          const success = await config.refreshToken();
          if (success) {
            // 刷新成功，抛出特殊错误让调用方重试
            const retryError = new UnauthorizedError('Token 已刷新，请重试');
            (retryError as UnauthorizedError & { shouldRetry?: boolean }).shouldRetry = true;
            throw retryError;
          }
        } catch (refreshError) {
          // 刷新失败，继续跳转登录
          console.error('Token refresh failed:', refreshError);
        }
      }

      // 跳转登录
      redirectToLogin(path);
      throw new UnauthorizedError('未授权，正在跳转登录页');

    case 'bff-refresh-cookie':
      // BFF 模式：尝试调用刷新端点
      if (config.refreshToken) {
        try {
          const success = await config.refreshToken();
          if (success) {
            const retryError = new UnauthorizedError('Session 已刷新，请重试');
            (retryError as UnauthorizedError & { shouldRetry?: boolean }).shouldRetry = true;
            throw retryError;
          }
        } catch (refreshError) {
          console.error('Session refresh failed:', refreshError);
        }
      }

      // 跳转登录
      redirectToLogin(path);
      throw new UnauthorizedError('未授权，正在跳转登录页');

    case 'cookie-session':
    default:
      // Cookie Session 模式：直接跳转登录
      redirectToLogin(path);
      throw new UnauthorizedError('未授权，正在跳转登录页');
  }
}

/**
 * 获取登录后应该跳转的路径
 */
export function getRedirectPath(): string | null {
  if (!isBrowser) return null;
  return sessionStorage.getItem(currentConfig.redirectStorageKey);
}

/**
 * 清除存储的重定向路径
 */
export function clearRedirectPath(): void {
  if (!isBrowser) return;
  sessionStorage.removeItem(currentConfig.redirectStorageKey);
}
