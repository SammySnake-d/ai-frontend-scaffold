/**
 * 服务层统一入口
 * 提供所有业务服务的访问接口
 *
 * @example
 * ```typescript
 * // 推荐：使用统一的 services 对象
 * import services from '@/lib/services';
 *
 * const user = await services.auth.getCurrentUser();
 * ```
 *
 * @example
 * ```typescript
 * // 按需导入：直接导入特定服务
 * import { AuthService } from '@/lib/services';
 *
 * const user = await AuthService.getCurrentUser();
 * ```
 */

import { AuthService } from './auth';

/**
 * 服务对象
 * 集中导出所有业务服务
 */
const services = {
  /** 认证服务 */
  auth: AuthService,
} as const;

export default services;

// ==================== 核心模块导出 ====================

export { apiClient, BaseService, apiConfig, cancelRequest, cancelAllRequests } from './core';

export {
  ApiErrorBase,
  NetworkError,
  TimeoutError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ServerError,
  ValidationError,
  isCancelError,
} from './core';

// 鉴权策略
export {
  getAuthMode,
  getAccessToken,
  setAccessToken,
  clearAccessToken,
  handleUnauthorized,
  configureAuthStrategy,
  getAuthConfig,
  resetAuthConfig,
  getRedirectPath,
  clearRedirectPath,
} from './core/auth-strategy';
export type { AuthMode, AuthStrategyConfig, UnauthorizedResult } from './core/auth-strategy';

export type {
  ApiResponse,
  ApiError,
  PaginationParams,
  PaginationResponse,
  RequestConfig,
} from './core';

// ==================== 业务服务导出 ====================

// 认证服务
export { AuthService } from './auth';
export type {
  User,
  OAuthLoginUrlResponse,
  OAuthCallbackRequest,
  LoginRequest,
  LoginResponse,
} from './auth';
