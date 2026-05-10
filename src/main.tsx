import React from 'react'
import ReactDOM from 'react-dom/client'
import { initNativeBridge } from './bridge'
import { initI18n } from './i18n'
import { AppRouter } from './router'
import ErrorBoundary from './components/ErrorBoundary'
import { reportPerformance } from './utils/performance'
import './index.css'

// 1. 初始化 Native Bridge
initNativeBridge()

// 2. 开启性能上报
reportPerformance()

// 2. 初始化国际化并挂载应用
async function bootstrap() {
  await initI18n()
  
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </React.StrictMode>,
  )
}

bootstrap()
