import React from 'react';
import { getCustomerData, getProductsByIds, getProductsData } from '@/lib/data';
import { notFound } from 'next/navigation';
import ClubPageView from './ClubPageView';

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const customer = await getCustomerData(slug);

    if (!customer) return { title: 'مشتری پیدا نشد | فان‌تک' };

    return {
        title: `${customer.name} | باشگاه اختصاصی فان‌تک`,
        description: `صفحه اختصاصی ${customer.name} در باشگاه مشتریان مجموعه فان‌تک`,
    };
}

export default async function CustomerClubPage({ params }) {
    const { slug, locale } = await params;
    const customer = await getCustomerData(slug);

    if (!customer) {
        notFound();
    }

    const recommendedIds = customer.recommended_products
        ? customer.recommended_products.split(',').filter(id => id).map(id => parseInt(id))
        : [];

    const recommendedProducts = recommendedIds.length > 0
        ? await getProductsByIds(recommendedIds, locale)
        : [];

    const allProducts = await getProductsData({ locale });

    return (
        <ClubPageView
            customer={customer}
            recommendedProducts={recommendedProducts}
            allProducts={allProducts}
            locale={locale}
        />
    );
}
