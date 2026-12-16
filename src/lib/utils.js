export const siteUrl = 'https://funtec.ir';

export const getUrl = (locale, path) => {
  if (locale === 'fa') return path || '/';
  return `/${locale}${path === '/' ? '' : path}`;
};
