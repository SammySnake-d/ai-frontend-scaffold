/**
 * 移动端检测 Hook 示例
 *
 * 文件命名规范：use-[name].ts
 * 导出规范：使用 named export
 */
import * as React from 'react';

const MOBILE_BREAKPOINT = 768;

/**
 * 检测当前是否为移动端设备
 *
 * @returns {boolean} 是否为移动端
 * @example
 * ```tsx
 * const isMobile = useIsMobile()
 *
 * return isMobile ? <MobileNav /> : <DesktopNav />
 * ```
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener('change', onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}
