import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { i18nBridge } from '../bridge/modules/all';
import { onNativeEvent } from '../bridge';

// 动态导入语言包
const resources = {
  'zh-CN': {
    common: () => import('../locales/zh-CN/common.json'),
  },
  'en': {
    common: () => import('../locales/en/common.json'),
  },
};

export async function initI18n() {
  let initialLang = 'en';
  
  try {
    // 从原生获取初始语言
    initialLang = await i18nBridge.getLanguage() || 'en';
  } catch (e) {
    console.warn('Failed to get language from native, fallback to en');
  }

  await i18n
    .use(initReactI18next)
    .init({
      resources: {}, // 初始为空，稍后加载
      lng: initialLang,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
    });

  // 加载初始语言包
  await loadLanguageResource(initialLang);

  // 监听原生语言变更
  onNativeEvent('languageChange', async (lang: string) => {
    if (lang !== i18n.language) {
      await loadLanguageResource(lang);
      i18n.changeLanguage(lang);
    }
  });
}

async function loadLanguageResource(lang: string) {
  const ns = 'common';
  if (!i18n.hasResourceBundle(lang, ns)) {
    const loader = (resources as any)[lang]?.[ns];
    if (loader) {
      const module = await loader();
      i18n.addResourceBundle(lang, ns, module.default, true, true);
    }
  }
}

export default i18n;
