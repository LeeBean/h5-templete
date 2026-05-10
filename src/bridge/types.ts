export interface BridgeResponse<T = any> {
  code: number;
  data: T;
  message?: string;
}

export interface BridgeRequest {
  id: string;
  method: string;
  params?: any;
}

export type NativeEventHandler = (data: any) => void;

declare global {
  interface Window {
    flutter_inappwebview: {
      callHandler: (method: string, ...args: any[]) => Promise<any>;
    };
    NativeBridge: {
      dispatch: (event: string, data: any) => void;
    };
  }
}
