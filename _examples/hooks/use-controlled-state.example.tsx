import * as React from 'react';

interface CommonControlledStateProps<T> {
  value?: T;
  defaultValue?: T;
}

/**
 * 受控状态 Hook
 * 用于处理受控和非受控组件的状态管理
 *
 * 特点：
 * - 支持受控模式（外部传入 value）
 * - 支持非受控模式（使用 defaultValue）
 * - 自动同步外部 value 变化
 * - 支持额外参数传递给 onChange
 *
 * @example
 * ```tsx
 * // 在自定义组件中使用
 * function MyInput({ value, defaultValue, onChange }: Props) {
 *   const [internalValue, setInternalValue] = useControlledState({
 *     value,
 *     defaultValue,
 *     onChange,
 *   })
 *
 *   return (
 *     <input
 *       value={internalValue}
 *       onChange={(e) => setInternalValue(e.target.value)}
 *     />
 *   )
 * }
 *
 * // 受控模式使用
 * <MyInput value={value} onChange={setValue} />
 *
 * // 非受控模式使用
 * <MyInput defaultValue="initial" onChange={console.log} />
 * ```
 *
 * @param props - 包含 value、defaultValue 和 onChange 的配置对象
 * @returns [当前值, 设置值的函数]
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useControlledState<T, Rest extends any[] = []>(
  props: CommonControlledStateProps<T> & {
    onChange?: (value: T, ...args: Rest) => void;
  }
): readonly [T, (next: T, ...args: Rest) => void] {
  const { value, defaultValue, onChange } = props;

  // 初始化内部状态
  const [state, setInternalState] = React.useState<T>(
    value !== undefined ? value : (defaultValue as T)
  );

  // 同步外部 value 变化
  React.useEffect(() => {
    if (value !== undefined) setInternalState(value);
  }, [value]);

  // 设置状态并触发 onChange
  const setState = React.useCallback(
    (next: T, ...args: Rest) => {
      setInternalState(next);
      onChange?.(next, ...args);
    },
    [onChange]
  );

  return [state, setState] as const;
}
