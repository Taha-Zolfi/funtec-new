import LoginPage from './LoginView.jsx';
import initTranslations from '../../i18n';
import TranslationsProvider from '../../components/TranslationsProvider';
import Navbar2 from '../home2/Navbar2';

const i18nNamespaces = ['common'];

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export async function generateStaticParams() {
  const supportedLngs = ['fa', 'en', 'ar'];
  return supportedLngs.map((lang) => ({ locale: lang }));
}

export default async function Login({ params }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, i18nNamespaces);

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Navbar2 locale={locale} />
      <LoginPage />
    </TranslationsProvider>
  );
}

