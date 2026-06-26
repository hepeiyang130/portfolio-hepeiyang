import zh from './zh.json';
import en from './en.json';

const langs: Record<string, any> = { zh, en };

/**
 * 根据 key 路径获取翻译文本
 * 用法: t('hero.name', 'zh') → '何沛阳'
 */
export function t(key: string, locale: string = 'zh'): string {
  return key.split('.').reduce((obj: any, k: string) => obj?.[k], langs[locale]) ?? key;
}

/**
 * 从 URL 路径推断当前语言
 * '/' → 'zh', '/en/' → 'en', '/en/xxx' → 'en'
 */
export function getLocale(url: URL): string {
  return url.pathname.startsWith('/en') ? 'en' : 'zh';
}

/**
 * 获取切换语言后的 URL 路径
 * 当前 zh → 返回 /en/ 路径; 当前 en → 返回 / 路径
 */
export function getAlternateUrl(url: URL): string {
  const locale = getLocale(url);
  if (locale === 'zh') {
    return '/en/' + (url.hash || '');
  }
  return '/' + (url.hash || '');
}
