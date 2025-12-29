/**
 * 认证服务模块
 *
 * @description
 * 提供用户认证相关的功能，包括：
 * - OAuth 登录
 * - 用户名密码登录
 * - 登出
 * - 获取当前用户信息
 *
 * @example
 * ```typescript
 * import { AuthService } from '@/lib/services';
 *
 * // 获取当前用户
 * const user = await AuthService.getCurrentUser();
 *
 * // 登出
 * await AuthService.logout();
 * ```
 */

export { AuthService } from './auth.service';
export type {
  User,
  OAuthLoginUrlResponse,
  OAuthCallbackRequest,
  LoginRequest,
  LoginResponse,
} from './types';
