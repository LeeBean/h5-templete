import React, { useEffect } from 'react';
import { Button, Space, Card } from 'antd-mobile';
import { useTranslation } from 'react-i18next';
import { device, router } from '../../bridge/modules/all';

const Home: React.FC = () => {
  const { t } = useTranslation('common');

  useEffect(() => {
    document.title = t('hello');
  }, [t]);

  const handleScan = async () => {
    try {
      const result = await device.scanCode();
      console.log('Scan result:', result);
    } catch (e) {
      console.error(e);
    }
  };

  const goToProfile = () => {
    // 内部跳转
    window.location.hash = '#/profile'; // 或者使用 navigate
  };

  const openNativeProfile = () => {
    router.pushNative({ page: 'profile', params: { userId: '123' } });
  };

  const goToDemo = () => {
    window.location.hash = '#/demo';
  };

  return (
    <div style={{ padding: 16 }}>
      <Space direction='vertical' block>
        <Card title={t('hello')}>
          欢迎来到混合 APP H5 框架
        </Card>

        <Button color='primary' block onClick={goToDemo}>
          查看 JS Bridge 调用示例
        </Button>

        <Button block onClick={handleScan}>
          调起原生扫码
        </Button>

        <Button block onClick={openNativeProfile}>
          跳转原生个人中心
        </Button>
      </Space>
    </div>
  );
};

export default Home;
