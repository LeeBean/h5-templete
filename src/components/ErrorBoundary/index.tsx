import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ErrorBlock } from 'antd-mobile';
import { logger } from '../../bridge/modules/all';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    // 上报错误到原生监控
    logger.reportLog('error', error.message, { stack: error.stack, info: errorInfo });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20 }}>
          <ErrorBlock status='default' title='Something went wrong' description='The application encountered an error' />
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
