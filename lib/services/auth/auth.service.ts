import { BaseService } from '../core/base.service';
import type { User, OAuthLoginUrlResponse, LoginRequest, LoginResponse } from './types';

/**
 * 认证服务
 *
 * @description
 * 提供用户认证相关的功能，包括：
 * - OAuth 登录
 * - 用户名密码登录
 * - 登出
 * - 获取当前用户信息
 */
export class AuthService extends BaseService {
  protected static readonly basePath = '/api/v1/auth';

  /**
   * 获取 OAuth 登录 URL
   *
   * @param callbackUrl - 登录成功后的回调 URL
   * @returns OAuth 登录 URL
   */
  static async getOAuthLoginUrl({
    callbackUrl,
  }: {
    callbackUrl?: string;
  }): Promise<OAuthLoginUrlResponse> {
    return this.get<OAuthLoginUrlResponse>('/oauth/url', { callback_url: callbackUrl });
  }

  /**
   * 用户名密码登录
   *
   * @param request - 登录请求
   * @returns 登录响应
   */
  static async login(request: LoginRequest): Promise<LoginResponse> {
    return this.post<LoginResponse>('/login', request);
  }

  /**
   * 登出
   */
  static async logout(): Promise<void> {
    await this.post('/logout');
  }

  /**
   * 获取当前用户信息
   *
   * @returns 当前用户信息
   */
  static async getCurrentUser(): Promise<User> {
    return this.get<User>('/me');
  }

  /**
   * 刷新 Token（Token 模式）
   *
   * @returns 新的 Access Token
   */
  static async refreshToken(): Promise<{ access_token: string; expires_in: number }> {
    return this.post<{ access_token: string; expires_in: number }>('/refresh');
  }
}
