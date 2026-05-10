import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from 'react-router-dom';
import { DotLoading } from 'antd-mobile';
import { useEffect } from 'react';
import { ui } from '../bridge/modules/all';

// 懒加载组件
const Home = lazy(() => import('../pages/Home/index'));
const Profile = lazy(() => import('../pages/Profile/index'));
const Demo = lazy(() => import('../pages/Demo/index'));

// 布局组件
const AppLayout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // 路由变化时同步原生导航栏
    ui.setHeader({ 
      title: document.title || 'H5 Page',
      backgroundColor: '#FFFFFF',
      theme: 'light',
      visible: true,
      fullscreen: false,
      safeArea: true
    });
    
    // 控制手势返回
    ui.setGestureBackEnabled(location.pathname !== '/');
  }, [location]);

  return (
    <div className="app-container">
      <Suspense fallback={<div className="loading-center"><DotLoading color='primary' /></div>}>
        <Outlet />
      </Suspense>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'demo',
        element: <Demo />,
      },
    ],
  },
]);

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};
