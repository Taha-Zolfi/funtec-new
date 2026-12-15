import initTranslations from '../../i18n';
import TranslationsProvider from '../../components/TranslationsProvider';
import AboutContent from './About';
import Navbar2 from '../home2/Navbar2';

const i18nNamespaces = ['common', 'about'];

export async function generateStaticParams() {
  const supportedLngs = ['fa', 'en', 'ar'];
  return supportedLngs.map((lang) => ({ locale: lang }));
}

export default async function Page({ params }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, i18nNamespaces);

  return (
    <TranslationsProvider 
      namespaces={i18nNamespaces} 
      locale={locale} // اینجا هم از locale استفاده می‌کنیم
      resources={resources}
    >
      <Navbar2 locale={locale} />
      <AboutContent />
    </TranslationsProvider>
  );
}
