import { logger } from '../bridge/modules/all';

/**
 * 采集并上报页面性能指标
 */
export function reportPerformance() {
  if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const timing = window.performance.timing;
        const metrics = {
          dns: timing.domainLookupEnd - timing.domainLookupStart,
          tcp: timing.connectEnd - timing.connectStart,
          request: timing.responseStart - timing.requestStart,
          domReady: timing.domContentLoadedEventEnd - timing.navigationStart,
          load: timing.loadEventEnd - timing.navigationStart,
          firstScreen: 0, // 可以通过 MutationObserver 采集更精确的首屏时间
        };

        logger.reportEvent('h5_performance', metrics);
      }, 0);
    });
  }
}
