'use client';

/**
 * 用户上下文示例
 *
 * 文件命名规范：[name]-context.tsx
 * 导出规范：
 * - Provider 组件：[Name]Provider
 * - Hook：use[Name]
 */
import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import services from '@/lib/services';
import type { User } from '@/lib/services/auth/types';

/** 用户状态接口 */
interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

/** 用户上下文接口 */
interface UserContextValue extends UserState {
  /** 重新获取用户信息 */
  refetch: () => Promise<void>;
  /** 用户登出 */
  logout: () => Promise<void>;
}

/** 用户上下文 */
const UserContext = createContext<UserContextValue | undefined>(undefined);

/**
 * 用户 Provider 组件
 *
 * @example
 * ```tsx
 * // 在 layout.tsx 中使用
 * export default function MainLayout({ children }) {
 *   return (
 *     <UserProvider>
 *       {children}
 *     </UserProvider>
 *   )
 * }
 * ```
 */
export function UserProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>({
    user: null,
    loading: true,
    error: null,
  });

  /** 获取用户信息 */
  const fetchUser = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const user = await services.auth.getCurrentUser();
      setState({ user, loading: false, error: null });
    } catch (error) {
      setState({
        user: null,
        loading: false,
        error: error instanceof Error ? error.message : '获取用户信息失败',
      });
    }
  }, []);

  /** 重新获取用户信息 */
  const refetch = useCallback(async () => {
    await fetchUser();
  }, [fetchUser]);

  /** 用户登出 */
  const logout = useCallback(async () => {
    try {
      await services.auth.logout();
      setState({ user: null, loading: false, error: null });
      window.location.href = '/login';
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '登出失败';
      setState((prev) => ({ ...prev, error: errorMessage }));
      throw new Error(errorMessage);
    }
  }, []);

  /** 组件挂载时获取用户信息 */
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <UserContext.Provider value={{ ...state, refetch, logout }}>{children}</UserContext.Provider>
  );
}

/**
 * 使用用户上下文的 Hook
 *
 * @returns {UserContextValue} 用户上下文值
 * @throws {Error} 如果在 UserProvider 外部使用
 *
 * @example
 * ```tsx
 * function UserProfile() {
 *   const { user, loading, error, logout } = useUser()
 *
 *   if (loading) return <Spinner />
 *   if (error) return <Error message={error} />
 *   if (!user) return <LoginPrompt />
 *
 *   return <div>Hello, {user.username}</div>
 * }
 * ```
 */
export function useUser(): UserContextValue {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
