'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import { I18nextProvider } from 'react-i18next';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next/initReactI18next';

export default function TranslationsProvider({ children, locale = 'fa', namespaces = ['common'], resources = null }) {
  const isInitialized = useRef(false);
  
  // Create i18n instance synchronously if resources are provided (SSR case)
  const ssrI18n = useMemo(() => {
    if (!resources) return null;
    
    const instance = createInstance();
    instance.use(initReactI18next);
    
    instance.init({
      lng: locale,
      resources,
      fallbackLng: 'fa',
      defaultNS: namespaces[0],
      ns: namespaces,
      react: {
        useSuspense: false,
      },
    });
    
    return instance;
  }, [resources, locale, namespaces]);
  
  const [clientI18n, setClientI18n] = useState(null);
  const finalI18n = ssrI18n || clientI18n;

  useEffect(() => {
    // Skip if we already have i18n from SSR resources
    if (ssrI18n || isInitialized.current) return;
    isInitialized.current = true;

    let mounted = true;

    const initI18n = async () => {
      try {
        const { default: initTranslations } = await import('@/app/i18n');
        const i18nInstance = createInstance();
        
        await initTranslations(locale, namespaces, i18nInstance, null);
        
        if (mounted) {
          setClientI18n(i18nInstance);
        }
      } catch (err) {
        console.error('Failed to initialize translations:', err);
      }
    };

    initI18n();

    return () => { 
      mounted = false; 
    };
  }, [locale, namespaces, ssrI18n]);

  if (!finalI18n) {
    return <>{children}</>;
  }

  return <I18nextProvider i18n={finalI18n}>{children}</I18nextProvider>;
}