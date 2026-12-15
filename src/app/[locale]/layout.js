import './system.css'
import DeveloperFooter from "../components/DeveloperFooter/DeveloperFooter";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const finalLocale = locale || 'fa';
  if (finalLocale !== 'fa') {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }
  return {};
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  return (
    <div className="ft-site" lang={locale} dir={locale==="en"?"ltr":"rtl"}>
      {children}
      <DeveloperFooter locale={locale} />
    </div>
  );
}
