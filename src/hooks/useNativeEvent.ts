import { useEffect } from 'react';
import { onNativeEvent } from '../bridge';

/**
 * 订阅原生事件的 Hook
 * @param event 事件名
 * @param handler 回调函数
 */
export function useNativeEvent(event: string, handler: (data: any) => void) {
  useEffect(() => {
    const unsub = onNativeEvent(event, handler);
    return () => {
      unsub();
    };
  }, [event, handler]);
}
