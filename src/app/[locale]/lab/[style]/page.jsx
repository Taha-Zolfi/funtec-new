import { notFound } from 'next/navigation'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import { getNewsData } from '@/lib/data'
import { heroData } from '../../home2/highlights'
import About from '../../home2/AboutSection'
import Video from '../../home2/VideoSection'
import News from '../../home2/NewsGrid'
import Products from '../../home2/ProductsSection'
import FAQ from '../../home2/FAQSection'
import Guide from '../../home2/SEOContentSection'
import Contact from '../../home2/ContactSection'
import { choices } from '../choices'
import { Switcher, Menu, Stories, Cinema, Planner, Play } from '../Scenes'
export async function generateMetadata({ params }) {
  const { style } = await params
  return { title: 'فان‌تک | ' + (choices.find((c) => c[0] === style)?.[1] || 'پیش‌نمایش') }
}
export default async function Concept({ params }) {
  const { style, locale } = await params
  if (locale !== 'fa' || !choices.some((c) => c[0] === style)) notFound()
  const names = ['common', 'contact', 'home']
  const { resources } = await initTranslations('fa', names)
  const news = await getNewsData({ locale: 'fa' }).catch(() => [])
  const blocks = {
    video: <Video locale="fa" />,
    products: <Products locale="fa" />,
    about: <About locale="fa" />,
    news: <News locale="fa" initialNews={news.filter((n) => n.title && n.slug).slice(0, 5)} />,
    faq: <FAQ locale="fa" />,
    guide: <Guide locale="fa" />,
    contact: <Contact locale="fa" />,
    stories: <Stories slides={heroData.fa} variant={style} />,
  }
  const order = {
    cinema: 'video stories about products news faq guide contact',
    plan: 'products stories guide video about faq news contact',
    play: 'stories video products news about guide faq contact',
  }
  const Hero = { cinema: Cinema, plan: Planner, play: Play }[style]
  return (
    <TranslationsProvider locale="fa" resources={resources} namespaces={names}>
      <main className={'lab ' + style} id="top">
        <Menu variant={style} />
        <Hero />
        {order[style].split(' ').map((k) => (
          <div className={'chapter chapter-' + k} key={k}>
            {blocks[k]}
          </div>
        ))}
        <Switcher variant={style} />
      </main>
    </TranslationsProvider>
  )
}
