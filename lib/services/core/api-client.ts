import axios, {
  AxiosError,
  AxiosResponse,
  CancelTokenSource,
  InternalAxiosRequestConfig,
} from 'axios';
import { apiConfig } from './config';
import {
  ApiErrorBase,
  NetworkError,
  TimeoutError,
  ForbiddenError,
  NotFoundError,
  ServerError,
  ValidationError,
  UnauthorizedError,
} from './errors';
import { handleUnauthorized, getAuthMode, getAccessToken, getAuthConfig } from './auth-strategy';
import type { ApiError, ApiResponse } from './types';

/**
 * 检查是否在浏览器环境
 */
const isBrowser = typeof window !== 'undefined';

/**
 * API 客户端实例
 * 统一处理请求配置、响应解析和错误处理
 */
const apiClient = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  withCredentials: apiConfig.withCredentials,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 请求取消令牌存储
 */
const cancelTokens = new Map<string, CancelTokenSource>();

/**
 * 请求缓存存储
 * 存储正在进行的请求 Promise，避免重复请求
 */
const pendingRequests = new Map<string, Promise<AxiosResponse<ApiResponse>>>();

/**
 * 生成请求的唯一键
 */
function getRequestKey(config: { method?: string; url?: string; data?: unknown }): string {
  const baseKey = `${config.method?.toUpperCase()}_${config.url}`;

  if (config.data) {
    try {
      const dataHash = JSON.stringify(config.data);
      return `${baseKey}_${dataHash}`;
    } catch {
      return baseKey;
    }
  }

  return baseKey;
}

/**
 * 请求拦截器
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const requestKey = getRequestKey(config);
    const source = axios.CancelToken.source();
    config.cancelToken = source.token;
    cancelTokens.set(requestKey, source);

    // 根据鉴权配置设置 withCredentials
    const authConfig = getAuthConfig();
    config.withCredentials = authConfig.withCredentials;

    // access-token 模式：添加 Authorization 头
    const authMode = getAuthMode();
    if (authMode === 'access-token') {
      const token = getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error: unknown) => Promise.reject(error)
);

/**
 * 401 处理已移至 auth-strategy.ts
 * handleUnauthorized 现在会抛出 UnauthorizedError，不再返回永不 resolve 的 Promise
 */

/**
 * 响应拦截器
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const requestKey = getRequestKey(response.config);
    cancelTokens.delete(requestKey);
    pendingRequests.delete(requestKey);
    return response;
  },
  (error: AxiosError<ApiError>) => {
    if (error.config) {
      const requestKey = getRequestKey(error.config);
      cancelTokens.delete(requestKey);
      pendingRequests.delete(requestKey);
    }

    // 请求被取消
    if (axios.isCancel(error)) {
      const cancelError = new Error(error.message || '请求已被取消') as Error & {
        __CANCEL__?: boolean;
      };
      cancelError.__CANCEL__ = true;
      return Promise.reject(cancelError);
    }

    // 401 未授权
    if (error.response?.status === 401) {
      const currentPath = isBrowser ? window.location.pathname + window.location.search : undefined;

      // handleUnauthorized 会抛出 UnauthorizedError
      // 如果配置了 refreshToken 且刷新成功，error.shouldRetry 为 true
      return handleUnauthorized(currentPath).catch(
        (authError: UnauthorizedError & { shouldRetry?: boolean }) => {
          if (authError.shouldRetry) {
            // Token 刷新成功，重试原请求
            return apiClient.request(error.config!);
          }
          return Promise.reject(authError);
        }
      );
    }

    // 403 权限不足
    if (error.response?.status === 403) {
      return Promise.reject(new ForbiddenError(error.response.data?.error_msg || '权限不足'));
    }

    // 404 资源未找到
    if (error.response?.status === 404) {
      return Promise.reject(
        new NotFoundError(error.response.data?.error_msg || '请求的资源不存在')
      );
    }

    // 400 验证错误
    if (error.response?.status === 400) {
      return Promise.reject(
        new ValidationError(
          error.response.data?.error_msg || '请求参数验证失败',
          error.response.data?.details
        )
      );
    }

    // 5xx 服务器错误
    if (error.response && error.response.status >= 500) {
      return Promise.reject(
        new ServerError(
          error.response.data?.error_msg || '服务器内部错误，请稍后重试',
          error.response.status
        )
      );
    }

    // 网络超时
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return Promise.reject(new TimeoutError());
    }

    // 网络连接错误
    if (
      !error.response ||
      error.code === 'ECONNREFUSED' ||
      error.code === 'ERR_NETWORK' ||
      error.message?.includes('Network Error') ||
      error.message?.includes('Failed to fetch')
    ) {
      return Promise.reject(new NetworkError('无法连接到服务器，请确认后端服务已启动'));
    }

    // 其他后端返回的错误
    if (error.response?.data?.error_msg) {
      return Promise.reject(
        new ApiErrorBase(
          error.response.data.error_msg,
          error.response.data.error_code,
          error.response.status,
          error.response.data.details
        )
      );
    }

    // 兜底错误
    return Promise.reject(new ApiErrorBase(error.message || '网络请求失败'));
  }
);

/**
 * 取消指定请求
 */
export function cancelRequest({ method, url }: { method: string; url: string }): void {
  const requestKey = `${method.toUpperCase()}_${url}`;
  const source = cancelTokens.get(requestKey);
  if (source) {
    source.cancel('请求已被手动取消');
    cancelTokens.delete(requestKey);
  }
}

/**
 * 取消所有请求
 */
export function cancelAllRequests(): void {
  cancelTokens.forEach((source) => {
    source.cancel('所有请求已被取消');
  });
  cancelTokens.clear();
}

/**
 * 创建带有请求去重功能的请求方法
 */
function createRequestMethod(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  hasBody: boolean
) {
  if (hasBody) {
    return <T = ApiResponse>(url: string, data?: unknown, config?: InternalAxiosRequestConfig) => {
      const requestKey = getRequestKey({ method: method.toUpperCase(), url, data });

      if (pendingRequests.has(requestKey)) {
        return pendingRequests.get(requestKey) as Promise<AxiosResponse<T>>;
      }

      const promise = apiClient[method]<T>(url, data, config);
      pendingRequests.set(requestKey, promise as Promise<AxiosResponse<ApiResponse>>);

      promise.finally(() => {
        pendingRequests.delete(requestKey);
      });

      return promise;
    };
  }

  return <T = ApiResponse>(url: string, config?: InternalAxiosRequestConfig) => {
    const requestKey = getRequestKey({ method: method.toUpperCase(), url, data: config?.params });

    if (pendingRequests.has(requestKey)) {
      return pendingRequests.get(requestKey) as Promise<AxiosResponse<T>>;
    }

    const promise = apiClient[method]<T>(url, config);
    pendingRequests.set(requestKey, promise as Promise<AxiosResponse<ApiResponse>>);

    promise.finally(() => {
      pendingRequests.delete(requestKey);
    });

    return promise;
  };
}

/**
 * 包装的 API 客户端
 */
const wrappedApiClient = {
  get: createRequestMethod('get', false) as <T = ApiResponse>(
    url: string,
    config?: InternalAxiosRequestConfig
  ) => Promise<AxiosResponse<T>>,
  post: createRequestMethod('post', true) as <T = ApiResponse>(
    url: string,
    data?: unknown,
    config?: InternalAxiosRequestConfig
  ) => Promise<AxiosResponse<T>>,
  put: createRequestMethod('put', true) as <T = ApiResponse>(
    url: string,
    data?: unknown,
    config?: InternalAxiosRequestConfig
  ) => Promise<AxiosResponse<T>>,
  patch: createRequestMethod('patch', true) as <T = ApiResponse>(
    url: string,
    data?: unknown,
    config?: InternalAxiosRequestConfig
  ) => Promise<AxiosResponse<T>>,
  delete: createRequestMethod('delete', false) as <T = ApiResponse>(
    url: string,
    config?: InternalAxiosRequestConfig
  ) => Promise<AxiosResponse<T>>,
};

export default wrappedApiClient;
