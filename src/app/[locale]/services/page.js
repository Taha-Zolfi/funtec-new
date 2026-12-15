// مسیر: src/app/[locale]/services/page.js

import initTranslations from '../../i18n';
import TranslationsProvider from '../../components/TranslationsProvider';
import ServicesPage from './services';
// [FIX] به جای api از توابع مستقیم دیتا استفاده می‌کنیم
import { getServicesData } from '@/lib/data';
import Navbar2 from '../home2/Navbar2';

const i18nNamespaces = ['common', 'services'];

export const revalidate = 3600

// CI has no live database. Populate the cache on first request.
export async function generateStaticParams() {
  return []
}

export default async function Services({ params }) {
  const resolved = await params;
  const currentLocale = resolved?.locale || 'fa';
  const { resources } = await initTranslations(currentLocale, i18nNamespaces);

  let servicesData = [];
  try {
    if (process.env.DATABASE_URL) servicesData = await getServicesData({locale: currentLocale});
  } catch (error) {
    console.error("Error fetching data for services page on server:", error.message);
  }

  return (
    <TranslationsProvider 
      namespaces={i18nNamespaces} 
      locale={currentLocale} 
      resources={resources}
    >
      <Navbar2 locale={currentLocale} />
      <ServicesPage initialServices={servicesData} />
    </TranslationsProvider>
  );
}