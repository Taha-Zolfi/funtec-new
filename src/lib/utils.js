export const siteUrl = 'https://funtec.ir';

export const getUrl = (locale, path) => {
  // Keep the search-indexed Persian article and contact URLs stable.
  if (locale === 'fa' && path !== '/contact' && !path?.startsWith('/news/')) return path || '/';
  return `/${locale}${path === '/' ? '' : path}`;
};
