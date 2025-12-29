/**
 * 用户信息
 */
export interface User {
  /** 用户 ID */
  id: number;
  /** 用户名 */
  username: string;
  /** 邮箱 */
  email?: string;
  /** 头像 URL */
  avatar_url?: string;
  /** 创建时间 */
  created_at: string;
  /** 更新时间 */
  updated_at: string;
}

/**
 * OAuth 登录 URL 响应
 */
export interface OAuthLoginUrlResponse {
  /** 登录 URL */
  url: string;
}

/**
 * OAuth 回调请求
 */
export interface OAuthCallbackRequest {
  /** 授权码 */
  code: string;
  /** 状态 */
  state?: string;
}

/**
 * 登录请求（用户名密码模式）
 */
export interface LoginRequest {
  /** 用户名或邮箱 */
  username: string;
  /** 密码 */
  password: string;
}

/**
 * 登录响应
 */
export interface LoginResponse {
  /** 用户信息 */
  user: User;
  /** Access Token（Token 模式） */
  access_token?: string;
  /** Token 过期时间（秒） */
  expires_in?: number;
}
