import EditorialNewsPage from './EditorialNewsPage'
import { shootingGuideArticle } from './shootingGuideData'

export default function BestShootingGameGuide({ locale = 'fa' }) {
  return <EditorialNewsPage locale={locale} article={shootingGuideArticle} />
}
