import { z } from 'zod';

/**
 * 环境变量 Schema
 */
const envSchema = z.object({
  // 后端服务
  BACKEND_URL: z.string().url().optional().default('http://localhost:8000'),
  AUTH_URL: z.string().url().optional(),
  FILES_URL: z.string().url().optional(),

  // 前端配置
  NEXT_PUBLIC_APP_URL: z.string().url().optional().default('http://localhost:3000'),

  // 鉴权配置
  AUTH_MODE: z
    .enum(['cookie-session', 'access-token', 'bff-refresh-cookie'])
    .optional()
    .default('cookie-session'),

  // 环境
  NODE_ENV: z.enum(['development', 'production', 'test']).optional().default('development'),
});

/**
 * 解析后的环境变量
 */
export const env = envSchema.parse({
  BACKEND_URL: process.env.BACKEND_URL,
  AUTH_URL: process.env.AUTH_URL,
  FILES_URL: process.env.FILES_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  AUTH_MODE: process.env.NEXT_PUBLIC_AUTH_MODE || process.env.AUTH_MODE,
  NODE_ENV: process.env.NODE_ENV,
});

/**
 * 是否为开发环境
 */
export const isDev = env.NODE_ENV === 'development';

/**
 * 是否为生产环境
 */
export const isProd = env.NODE_ENV === 'production';
