'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
} from 'react';

/**
 * 用户类型定义
 */
interface User {
  id: string;
  username: string;
  nickname?: string;
  email?: string;
  avatar_url?: string;
  is_admin?: boolean;
  created_at?: string;
}

/**
 * 用户状态接口
 */
interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

/**
 * 用户上下文接口
 */
interface UserContextValue extends UserState {
  refetch: () => Promise<void>;
  logout: () => Promise<void>;
}

/**
 * 用户上下文
 */
const UserContext = createContext<UserContextValue | undefined>(undefined);

/**
 * 用户 Provider 组件示例
 *
 * 特点：
 * - 自动获取用户信息
 * - 提供登出功能
 * - 错误处理
 * - 组件卸载时取消请求
 *
 * @example
 * ```tsx
 * <UserProvider>
 *   <App />
 * </UserProvider>
 * ```
 */
export function UserProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>({
    user: null,
    loading: true,
    error: null,
  });

  const isMountedRef = useRef(true);

  /**
   * 获取用户信息
   */
  const fetchUser = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      // TODO: 替换为实际的 API 调用
      // const user = await services.auth.getUserInfo()
      const user: User = {
        id: '1',
        username: 'demo_user',
        nickname: 'Demo User',
        email: 'demo@example.com',
        avatar_url: '',
        is_admin: false,
      };

      if (!isMountedRef.current) return;

      setState({ user, loading: false, error: null });
    } catch (error) {
      if (!isMountedRef.current) return;

      setState({
        user: null,
        loading: false,
        error: error instanceof Error ? error.message : '获取用户信息失败',
      });
    }
  }, []);

  /**
   * 重新获取用户信息
   */
  const refetch = useCallback(async () => {
    await fetchUser();
  }, [fetchUser]);

  /**
   * 用户登出
   */
  const logout = useCallback(async () => {
    try {
      // TODO: 替换为实际的登出 API 调用
      // await services.auth.logout()

      if (!isMountedRef.current) return;

      setState({ user: null, loading: false, error: null });
      window.location.href = '/login';
    } catch (error) {
      if (!isMountedRef.current) {
        throw error;
      }

      const errorMessage = error instanceof Error ? error.message : '登出失败';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw new Error(errorMessage);
    }
  }, []);

  /**
   * 组件挂载时获取用户信息
   */
  useEffect(() => {
    isMountedRef.current = true;
    fetchUser();

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchUser]);

  return (
    <UserContext.Provider
      value={{
        ...state,
        refetch,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

/**
 * 使用用户上下文的 Hook
 *
 * @example
 * ```tsx
 * const { user, loading, error, refetch, logout } = useUser()
 *
 * if (loading) return <Loading />
 * if (error) return <Error message={error} />
 * if (!user) return <Login />
 *
 * return <Dashboard user={user} />
 * ```
 */
export function useUser(): UserContextValue {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
