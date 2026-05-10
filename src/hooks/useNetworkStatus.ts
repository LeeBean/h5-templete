import { useState, useEffect } from 'react';
import { device } from '../bridge/modules/all';

export function useNetworkStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const info = await device.getDeviceInfo();
        setOnline(info?.networkType !== 'none');
      } catch (e) {
        setOnline(navigator.onLine);
      }
    };

    checkStatus();

    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return online;
}
