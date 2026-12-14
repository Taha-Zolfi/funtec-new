// src/app/[locale]/about/About.js
"use client"; // Required because it uses the useTranslation hook.

import dynamic from "next/dynamic";
import { useTranslation } from 'react-i18next';
import "./About.css";

// Dynamically import the client component to ensure it's not rendered on the server.
// This is crucial for animations and hooks like useEffect/useState.
const AboutClient = dynamic(() => import("./AboutClient"), {
  ssr: false,
  loading: () => <div className="about-loading"><div className="loading-spinner"></div></div>,
});

export default function AboutPage() {
  const { t, i18n } = useTranslation('about');
  const locale = i18n.language;

  // Fetch all data in one object to pass to the client component
  const pageData = {
    hero: t('hero', { returnObjects: true }) || {},
    statData: t('statData', { returnObjects: true }) || [],
    vision: t('vision', { returnObjects: true }) || {},
    mission: t('mission', { returnObjects: true }) || {},
    features: t('features', { returnObjects: true }) || [],
    values: t('values', { returnObjects: true }) || {},
    valuesData: t('valuesData', { returnObjects: true }) || [],
    process: t('process', { returnObjects: true }) || {},
    team: t('team', { returnObjects: true }) || {},
    timeline: t('timeline', { returnObjects: true }) || {},
    cta: t('cta', { returnObjects: true }) || {},
    ctaFeatures: t('ctaFeatures', { returnObjects: true }) || [],
    productsSection: t('productsSection', { returnObjects: true }) || {},
    whyChooseUs: t('whyChooseUs', { returnObjects: true }) || {},
  };

  return (
    <AboutClient data={pageData} locale={locale} />
  );
}