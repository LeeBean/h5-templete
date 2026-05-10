import { callNative } from '../index';

/** UI 模块配置接口 */
export interface HeaderConfig {
  title?: string;
  visible?: boolean;
  fullscreen?: boolean;
  safeArea?: boolean;
  backgroundColor?: string;
  theme?: 'light' | 'dark';
  showBack?: boolean;
  rightButtons?: Array<{
    id: string;
    text?: string;
    icon?: string;
  }>;
}

/** 设备信息接口 */
export interface DeviceInfo {
  model: string;            // 手机型号
  systemName: string;       // 系统名称 (iOS/Android)
  systemVersion: string;    // 系统版本
  appVersion: string;       // App版本
  networkType: 'wifi' | '4g' | '5g' | 'none'; // 网络类型
  language: string;         // 当前语言
}

/** 扫码结果接口 */
export interface ScanResult {
  data: string;             // 扫码内容
  format?: string;          // 编码格式
}

/** 位置信息接口 */
export interface LocationInfo {
  latitude: number;
  longitude: number;
  accuracy: number;
  address?: string;
}

/** UI 模块 */
export const ui = {
  setHeader: (params: HeaderConfig) => 
    callNative('ui.setHeader', params),
  
  setGestureBackEnabled: (enabled: boolean) => 
    callNative('ui.setGestureBackEnabled', { enabled }),

  setStatusBarStyle: (style: 'light' | 'dark') =>
    callNative('ui.setStatusBarStyle', { style }),
};

/** 设备模块 */
export const device = {
  scanCode: (params?: { type?: 'qr' | 'bar' }): Promise<ScanResult> => 
    callNative('device.scanCode', params),
    
  getDeviceInfo: (): Promise<DeviceInfo> => 
    callNative('device.getDeviceInfo'),
    
  getVersion: (): Promise<string> => 
    callNative('app.getVersion'),

  vibrate: (duration: number = 400) =>
    callNative('device.vibrate', { duration }),
};

/** 媒体模块 */
export const media = {
  callPhone: (phoneNumber: string) => 
    callNative('media.callPhone', { phoneNumber }),
    
  takePhoto: (options: { quality?: number; allowEdit?: boolean } = {}): Promise<{ path: string }> =>
    callNative('media.takePhoto', options),

  pickImage: (options: { count: number; allowEdit?: boolean }): Promise<Array<{ path: string }>> => 
    callNative('media.pickImage', options),
    
  previewImages: (images: string[], index: number = 0) => 
    callNative('media.previewImages', { images, index }),

  pickVideo: (options: { maxDuration?: number }): Promise<{ path: string; duration: number }> =>
    callNative('media.pickVideo', options),
};

/** 位置模块 */
export const location = {
  getCurrentPosition: (): Promise<LocationInfo> =>
    callNative('location.getCurrentPosition'),
  
  watchPosition: (): Promise<void> =>
    callNative('location.watchPosition'),
  
  stopWatchPosition: (): Promise<void> =>
    callNative('location.stopWatchPosition'),
};

/** 剪贴板模块 */
export const clipboard = {
  setText: (text: string) =>
    callNative('clipboard.setText', { text }),
  
  getText: (): Promise<string> =>
    callNative('clipboard.getText'),
};

/** 国际化模块 */
export const i18nBridge = {
  /** 获取当前语言 */
  getLanguage: () => 
    callNative('i18n.getLanguage'),
};

/** 存储模块 */
export const storage = {
  get: (key: string): Promise<any> => callNative('storage.get', { key }),
  set: (key: string, value: any) => callNative('storage.set', { key, value }),
  remove: (key: string) => callNative('storage.remove', { key }),
  clear: () => callNative('storage.clear'),
};

/** 路由模块 */
export const router = {
  pushNative: (params: { page: string; params?: any }) => 
    callNative('router.pushNative', params),
    
  pushWeb: (params: { url: string; title?: string }) => 
    callNative('router.pushWeb', params),
    
  closeCurrentPage: () => 
    callNative('router.closeCurrentPage'),
};

/** 监控与日志模块 */
export const logger = {
  reportLog: (level: 'info' | 'warn' | 'error', message: string, extra?: any) => 
    callNative('logger.reportLog', { level, message, ...extra }),
    
  reportEvent: (event: string, params?: any) => 
    callNative('logger.reportEvent', { event, params }),
};

/** 支付模块 */
export const payment = {
  pay: (type: 'wechat' | 'alipay', orderInfo: string | object): Promise<{ status: 'success' | 'fail' | 'cancel' }> => 
    callNative(`payment.${type}`, { orderInfo }),
};

/** 文件与 App 模块 */
export const app = {
  checkUpdate: (): Promise<{ hasUpdate: boolean; version?: string; url?: string }> => 
    callNative('app.checkUpdate'),
  
  share: (params: { title?: string; text?: string; url?: string; image?: string }) =>
    callNative('app.share', params),
  
  openURL: (url: string) => callNative('app.openURL', { url }),
};
