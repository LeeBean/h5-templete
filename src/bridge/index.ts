import { BridgeResponse, NativeEventHandler } from './types';

const eventHandlers: Map<string, Set<NativeEventHandler>> = new Map();

/**
 * 通用调用原生方法封装
 * @param method 方法名
 * @param params 参数
 * @returns Promise
 */
export async function callNative<T = any>(method: string, params?: any): Promise<T> {
  if (window.flutter_inappwebview?.callHandler) {
    try {
      const response: BridgeResponse<T> = await window.flutter_inappwebview.callHandler(method, params);
      if (response && response.code === 0) {
        return response.data;
      } else {
        throw new Error(response?.message || `Native call failed: ${method}`);
      }
    } catch (error) {
      console.error(`JSBridge Error [${method}]:`, error);
      throw error;
    }
  } else {
    console.warn(`JSBridge Warning: flutter_inappwebview not found. Method [${method}] called with:`, params);
    
    // 浏览器环境降级处理：返回 Resolved Promise 避免应用崩溃
    // 可以根据 method 返回一些 Mock 数据
    const mockData: Record<string, any> = {
      'i18n.getLanguage': 'zh-CN',
      'device.getDeviceInfo': {
        model: 'Browser Mock',
        systemName: 'Web',
        systemVersion: '1.0',
        appVersion: '1.0.0',
        networkType: 'wifi',
        language: 'zh-CN'
      },
      'storage.get': null,
      'app.getVersion': '1.0.0-mock'
    };

    return Promise.resolve(mockData[method] ?? ({} as T));
  }
}

/**
 * 订阅原生事件
 * @param event 事件名
 * @param handler 回调
 * @returns 取消订阅函数
 */
export function onNativeEvent(event: string, handler: NativeEventHandler) {
  if (!eventHandlers.has(event)) {
    eventHandlers.set(event, new Set());
  }
  eventHandlers.get(event)?.add(handler);

  return () => {
    eventHandlers.get(event)?.delete(handler);
  };
}

/**
 * 初始化原生桥接
 * 注入 window.NativeBridge.dispatch 供原生调用
 */
export function initNativeBridge() {
  window.NativeBridge = {
    dispatch: (event: string, data: any) => {
      console.log(`[Native -> H5] Event: ${event}`, data);
      const handlers = eventHandlers.get(event);
      if (handlers) {
        handlers.forEach((handler) => handler(data));
      }
    },
  };
}
