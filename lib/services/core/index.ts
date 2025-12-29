/**
 * 核心服务模块
 *
 * @description
 * 提供服务层的核心基础设施，包括：
 * - API 客户端
 * - 服务基类
 * - 错误类型
 * - 通用类型定义
 */

export { default as apiClient, cancelRequest, cancelAllRequests } from './api-client';
export { BaseService } from './base.service';
export { apiConfig } from './config';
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
} from './errors';
export type {
  ApiResponse,
  ApiError,
  PaginationParams,
  PaginationResponse,
  RequestConfig,
} from './types';
