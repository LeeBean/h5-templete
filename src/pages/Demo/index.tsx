import React, { useState } from 'react';
import { Button, Space, Card, List, Toast, Divider } from 'antd-mobile';
import { ui, device, media, router, storage, app } from '../../bridge/modules/all';
import { useNativeEvent } from '../../hooks/useNativeEvent';

const Demo: React.FC = () => {
  const [lang, setLang] = useState<string>('unknown');
  const [deviceInfo, setDeviceInfo] = useState<any>(null);

  // 监听原生语言变更事件
  useNativeEvent('languageChange', (data) => {
    setLang(data);
    Toast.show(`原生切换语言为: ${data}`);
  });

  // 1. UI 相关
  const handleSetHeader = () => {
    ui.setHeader({
      title: '沉浸式示例',
      backgroundColor: '#1677ff',
      theme: 'dark',
      fullscreen: true,
      safeArea: true
    });
    Toast.show('已设置为蓝色沉浸式导航栏');
  };

  const handleResetHeader = () => {
    ui.setHeader({
      title: 'JSBridge Demo',
      backgroundColor: '#FFFFFF',
      theme: 'light',
      fullscreen: false
    });
  };

  // 2. 设备相关
  const handleScan = async () => {
    try {
      const result = await device.scanCode();
      Toast.show(`扫码结果: ${result.data}`);
    } catch (e: any) {
      Toast.show(e.message || '取消扫码');
    }
  };

  const handleGetInfo = async () => {
    const info = await device.getDeviceInfo();
    setDeviceInfo(info);
  };

  // 3. 媒体相关
  const handleTakePhoto = async () => {
    const photo = await media.takePhoto({ quality: 90 });
    console.log('Photo taken:', photo);
    Toast.show('拍照成功（见控制台）');
  };

  const handlePreview = () => {
    media.previewImages([
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500'
    ]);
  };

  // 4. 存储与路由
  const handleStorage = async () => {
    await storage.set('demo_key', { time: Date.now() });
    const val = await storage.get('demo_key');
    Toast.show(`存储读取成功: ${JSON.stringify(val)}`);
  };

  const handleClose = () => {
    router.closeCurrentPage();
  };

  return (
    <div style={{ padding: '16px', paddingBottom: '40px' }}>
      <Space direction="vertical" block>
        <Card title="UI 控制">
          <Space wrap>
            <Button color="primary" size="small" onClick={handleSetHeader}>沉浸式 Header</Button>
            <Button size="small" onClick={handleResetHeader}>重置 Header</Button>
            <Button size="small" onClick={() => ui.setGestureBackEnabled(false)}>禁用侧滑返回</Button>
          </Space>
        </Card>

        <Card title="系统能力">
          <Space wrap>
            <Button color="success" size="small" onClick={handleScan}>调起扫码</Button>
            <Button size="small" onClick={handleTakePhoto}>拍照</Button>
            <Button size="small" onClick={handlePreview}>图片预览</Button>
            <Button size="small" onClick={() => device.vibrate()}>震动反馈</Button>
          </Space>
        </Card>

        <Card title="数据与通信">
          <Space wrap>
            <Button size="small" onClick={handleGetInfo}>获取设备信息</Button>
            <Button size="small" onClick={handleStorage}>KV 存储测试</Button>
            <Button size="small" onClick={() => app.share({ title: '分享标题', url: 'https://google.com' })}>调起分享</Button>
          </Space>
          {deviceInfo && (
            <div style={{ marginTop: 12, fontSize: 12, color: '#666', background: '#f0f0f0', padding: 8 }}>
              <pre>{JSON.stringify(deviceInfo, null, 2)}</pre>
            </div>
          )}
          <div style={{ marginTop: 8, fontSize: 13 }}>
            当前订阅语言状态: <span style={{ color: '#1677ff' }}>{lang}</span>
          </div>
        </Card>

        <Card title="路由跳转">
          <Space wrap>
            <Button size="small" onClick={() => router.pushNative({ page: 'setting' })}>跳转原生设置</Button>
            <Button size="small" onClick={() => router.pushWeb({ url: 'https://m.baidu.com', title: '百度' })}>打开新网页</Button>
            <Button color="danger" size="small" onClick={handleClose}>关闭当前 WebView</Button>
          </Space>
        </Card>
      </Space>

      <Divider>End of Demo</Divider>
    </div>
  );
};

export default Demo;
