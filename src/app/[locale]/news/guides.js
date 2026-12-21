import escapeRoom from './custom/escapeRoom'
import indoorPark from './custom/indoorPark'
import investment from './custom/investment'
import laserIncome from './custom/laserIncome'
import laserManufacturer from './custom/laserManufacturer'
import modernGames from './custom/modernGames'
import paymentPlans from './custom/paymentPlans'
import playCentre from './custom/playCentre'
import priceGuide from './custom/priceGuide'
import setupCost from './custom/setupCost'
import { shootingGuideArticle } from './custom/shootingGuideData'
import { funTouchComparisonArticle } from './custom/funTouchComparisonData'
import { groupGamesArticle } from './custom/groupGamesData'

// Keep the archive's headline, lead photo and CMS overrides. This is the
// long-form material only. Source dates are publication dates unless noted.
const guides = [
  {
    ...laserIncome,
    edition: 'arena',
    related: [laserManufacturer.slug, investment.slug],
    product: 'لیزر-تگ',
  },
  {
    ...setupCost,
    edition: 'build',
    related: [priceGuide.slug, indoorPark.slug],
    published: '2024-06-20',
    revised: true,
  },
  { ...paymentPlans, edition: 'credit', related: [priceGuide.slug, setupCost.slug] },
  { ...priceGuide, edition: 'prices', related: [paymentPlans.slug, setupCost.slug] },
  {
    ...modernGames,
    edition: 'maze',
    related: [escapeRoom.slug, indoorPark.slug],
    published: '2024-01-05',
    revised: true,
    product: 'لیزر-ماز',
  },
  {
    ...laserManufacturer,
    edition: 'factory',
    related: [laserIncome.slug, priceGuide.slug],
    product: 'لیزر-تگ',
  },
  { ...playCentre, edition: 'play', related: [indoorPark.slug, setupCost.slug], product: 'خانه-کودک' },
  { ...escapeRoom, edition: 'escape', related: [modernGames.slug, investment.slug], product: 'اتاق-فرار' },
  { ...indoorPark, edition: 'park', related: [groupGamesArticle.slug, priceGuide.slug] },
  { ...investment, edition: 'capital', related: [laserIncome.slug, paymentPlans.slug] },
  {
    ...groupGamesArticle,
    edition: 'team',
    related: [funTouchComparisonArticle.slug, shootingGuideArticle.slug],
    highlight: 'بازی‌های گروهی',
    revised: true,
    heroAlt: 'گروهی از بازیکنان در حال رقابت در سالن بازی',
  },
  {
    ...funTouchComparisonArticle,
    edition: 'touch',
    related: [groupGamesArticle.slug, shootingGuideArticle.slug],
    highlight: 'فان‌تاچ',
    revised: true,
  },
  {
    ...shootingGuideArticle,
    edition: 'range',
    related: [groupGamesArticle.slug, funTouchComparisonArticle.slug],
    highlight: 'دستگاه تیراندازی',
    revised: true,
  },
]

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]))

// The three photo essays already store their text and pictures separately.
export function chapters(guide) {
  const { comparison, tool, sections, faqs } = guide
  const story = tool
    ? [
        { id: 'article-start', title: guide.summaryTitle, blocks: [{ summary: guide.summary }] },
        { id: 'tool-title', title: tool.title, blocks: [tool.description, { tabs: tool.tabs }] },
        ...sections.map(({ id, title, paragraphs, image, link }) => ({
          id,
          title,
          blocks: [...paragraphs, image, link && { ...link, href: '/fa' + link.href }].filter(Boolean),
        })),
        {
          id: 'comparison-title',
          title: comparison.title,
          blocks: [
            comparison.description,
            {
              table: [
                ['معیار', ...comparison.columns],
                ...comparison.rows.map((row) => [row.label, row.good, row.other]),
              ],
            },
          ],
        },
        {
          id: 'gallery-title',
          title: guide.galleryTitle,
          blocks: [guide.galleryDescription, { gallery: guide.gallery }],
        },
        {
          id: 'products-title',
          title: guide.productsTitle,
          blocks: [guide.productsDescription, { products: guide.products }],
        },
      ]
    : [...sections]
  if (guide.lead) story[0].blocks.unshift(guide.lead)
  if (faqs?.length)
    story.push({
      id: guide.faqTitle ? 'faq-title' : 'faq',
      title: guide.faqTitle || 'پرسش‌های متداول',
      blocks: [{ faqs }],
    })
  return story
}
