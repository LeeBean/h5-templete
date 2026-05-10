# Flutter Hybrid H5 Template

本项目是一个高性能、生产级别的混合 APP H5 业务框架，基于 **React 19** 和 **Vite 8** 构建。它专为与 Flutter 原生壳（通过 `flutter_inappwebview`）深度协同而设计。

## 🚀 技术栈

- **框架**: [React 19](https://react.dev/) (使用最新的 `useTransition`, `use` 等特性)
- **类型安全**: [TypeScript 5.x](https://www.typescriptlang.org/)
- **构建工具**: [Vite 8](https://vitejs.dev/)
- **UI 组件库**: [Ant Design Mobile v5](https://mobile.ant.design/)
- **状态管理**: [Zustand v5](https://docs.pmnd.rs/zustand/)
- **路由**: [React Router v7](https://reactrouter.com/) (支持懒加载、Suspense 及原生导航栏协同)
- **国际化**: [react-i18next](https://react.i18next.com/) (支持与原生 App 实时语言同步)
- **网络请求**: [Axios](https://axios-http.com/) (封装了 Bridge Token 注入及业务错误处理)

## 🏗 核心架构特性

### 1. JS Bridge 通信
- **H5 -> Native**: 封装了 `callNative` 工具函数，返回 Promise，支持超时和错误拦截。
- **Native -> H5**: 建立了事件订阅机制 `useNativeEvent`，原生端可实时推送状态（如语言变更、前后台切换）。
- **完整 API**: 涵盖 UI 控制、设备信息、媒体采集、位置定位、原生存储、支付、分享等。

### 2. 沉浸式与安全区域
- 支持 **沉浸式全屏模式** (`fullscreen: true`)，WebView 可延伸至手机刘海/状态栏下方。
- 内置 CSS 变量 `--safe-area-top` 等，完美适配 iOS/Android 各种刘海屏布局。

### 3. 性能与监控
- **首屏优化**: Vite 相对路径打包，配合原生资源拦截实现离线加载（秒开）。
- **异常捕获**: 集成 `ErrorBoundary`，自动捕获 React 运行时错误并通过 Bridge 上报原生日志系统。
- **性能采集**: 自动采集并上报 `Navigation Timing` 指标，监控首屏、DNS、TCP 等耗时。

## 📂 快速开发指南

### 安装与运行
```bash
# 安装依赖
npm install

# 启动本地开发 (支持手机 IP 访问)
npm run dev

# 生产环境打包 (输出至 dist 目录)
npm run build
```

### Bridge 调用示例
详细接口文档请参考 [BRIDGE_DOC.md](./BRIDGE_DOC.md)。

```typescript
import { ui, device } from '@/bridge/modules/all';

// 1. 设置沉浸式 Header
ui.setHeader({
  title: '我的订单',
  fullscreen: true,
  theme: 'light'
});

// 2. 调用扫码
const onScan = async () => {
  const { data } = await device.scanCode();
  console.log('扫码结果:', data);
};
```

### 样式变量
项目在 `src/index.css` 中定义了全局变量，建议业务开发时优先使用：
- `--app-bg-color`: 页面背景色
- `--safe-area-top`: 顶部安全区距离 (env-safe-area-inset-top)

## 📝 离线包部署规范
1. **打包配置**: `vite.config.ts` 中的 `base: './'` 确保了资源引用为相对路径。
2. **离线加载**: Flutter 壳需拦截 WebView 请求，优先匹配本地 assets 目录下的静态资源。
3. **缓存策略**: 生产环境构建开启了 Rollup 分包策略，公共库（React, AntD）将独立打包以利于持久化缓存。
