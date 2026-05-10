# JS Bridge 接口文档

本项目采用 `flutter_inappwebview` 提供的 `callHandler` 机制实现 H5 与 Flutter 原生的双向通信。

---

## 1. 通信协议

### 1.1 H5 调用原生 (Request/Response)

所有方法通过 `callNative(method, params)` 调用，返回 `Promise<T>`。

**响应格式：**

```json
{
  "code": 0,       // 0: 成功, 非 0: 失败
  "data": {},      // 返回的业务数据
  "message": ""    // 错误描述 (当 code != 0 时必填)
}
```

### 1.2 原生推送事件 (Event/Subscription)

原生通过注入 `window.NativeBridge.dispatch(event, data)` 推送事件。H5 使用 `useNativeEvent` Hook 订阅。

---

## 2. API 模块详述

### 2.1 UI 模块 (`ui`)

| 方法名 | 说明 | 参数定义 |
| :--- | :--- | :--- |
| `ui.setHeader` | 设置导航栏、状态栏及沉浸式样式 | `HeaderConfig` |
| `ui.setGestureBackEnabled` | 是否允许原生手势侧滑返回 | `{ enabled: boolean }` |
| `ui.setStatusBarStyle` | 独立设置状态栏颜色风格 | `{ style: 'light' \| 'dark' }` |

#### `HeaderConfig` 参数对象

| 属性 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | 否 | 导航栏标题 |
| `visible` | `boolean` | 否 | 是否显示原生导航栏 |
| `fullscreen` | `boolean` | 否 | **沉浸式全屏**：WebView 延伸至状态栏下 |
| `safeArea` | `boolean` | 否 | 是否自动预留顶部安全距离 |
| `backgroundColor` | `string` | 否 | 导航栏背景颜色 (Hex/RGBA) |
| `theme` | `string` | 否 | 主题风格：`light` (黑字) 或 `dark` (白字) |
| `showBack` | `boolean` | 否 | 是否显示左侧返回按钮 |

---

### 2.2 设备模块 (`device`)

| 方法名 | 说明 | 返回值定义 |
| :--- | :--- | :--- |
| `device.scanCode` | 调起原生扫码界面 | `ScanResult` |
| `device.getDeviceInfo` | 获取设备及系统基础信息 | `DeviceInfo` |
| `device.vibrate` | 触发设备震动反馈 | `void` |

#### `ScanResult` 对象

| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `data` | `string` | 扫码解析后的字符串内容 |
| `format` | `string` | 编码格式 (如 QR_CODE, BARCODE) |

#### `DeviceInfo` 对象

| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| `model` | `string` | 手机型号 (如 iPhone 15 Pro) |
| `systemName` | `string` | 系统名称 (iOS / Android) |
| `systemVersion` | `string` | 系统版本号 |
| `appVersion` | `string` | 当前 App 业务版本号 |
| `networkType` | `string` | 网络类型 (`wifi`, `4g`, `5g`, `none`) |
| `language` | `string` | 当前系统语言标识 |

---

### 2.3 媒体模块 (`media`)

| 方法名 | 说明 | 参数 / 返回值 |
| :--- | :--- | :--- |
| `media.takePhoto` | 调起摄像头拍照 | `{ quality: number } -> { path: string }` |
| `media.pickImage` | 从相册选择图片 | `{ count: number } -> Array<{ path: string }>` |
| `media.previewImages` | 全屏预览图片列表 | `{ images: string[], index: number }` |

---

### 2.4 存储与路由 (`storage` / `router`)

| 方法名 | 说明 | 参数定义 |
| :--- | :--- | :--- |
| `storage.get` | 读取原生共享存储 | `{ key: string } -> Promise<any>` |
| `storage.set` | 写入原生共享存储 | `{ key: string, value: any }` |
| `router.pushNative` | 跳转到指定的原生页面 | `{ page: string, params: object }` |
| `router.closeCurrentPage` | 退出并关闭当前 WebView | - |

---

### 2.5 支付模块 (`payment`)

| 方法名 | 说明 | 参数 / 返回值 |
| :--- | :--- | :--- |
| `payment.pay` | 调起第三方支付插件 | `{ type: 'wechat' | 'alipay', orderInfo: any }` |

**支付返回结果：** `Promise<{ status: 'success' | 'fail' | 'cancel' }>`

---

## 3. 全局推送事件 (Native -> H5)

| 事件名 | 数据定义 | 说明 |
| :--- | :--- | :--- |
| `languageChange` | `string` | 语言切换，如 `"zh-CN"`, `"en"` |
| `appStateChange` | `string` | App 前后台状态：`"active"` 或 `"background"` |
| `networkStatusChange` | `object` | 网络环境变化，返回 `{ networkType: string }` |

---

## 4. 常用场景代码示例

### 4.1 沉浸式全屏初始化

```typescript
import { useEffect } from 'react';
import { ui } from '@/bridge/modules/all';

const MyPage = () => {
  useEffect(() => {
    ui.setHeader({
      visible: false,      // 隐藏原生导航栏
      fullscreen: true,    // 开启沉浸式
      safeArea: false,     // H5 自己处理顶部间距
      theme: 'dark'        // 状态栏图标设为白色
    });
  }, []);

  return (
    <div style={{ paddingTop: 'var(--safe-area-top)' }}>
      {/* 页面内容 */}
    </div>
  );
};
```

### 4.2 扫码调用

```typescript
const handleScan = async () => {
  try {
    const { data } = await device.scanCode({ type: 'qr' });
    console.log('扫码结果:', data);
  } catch (err) {
    console.error('扫码失败或取消');
  }
};
```

### 4.3 监听语言变更

```typescript
useNativeEvent('languageChange', (lang) => {
  i18n.changeLanguage(lang);
});
```
