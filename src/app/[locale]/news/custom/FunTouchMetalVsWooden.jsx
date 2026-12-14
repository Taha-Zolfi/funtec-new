import EditorialNewsPage from './EditorialNewsPage'
import { funTouchComparisonArticle } from './funTouchComparisonData'

export default function FunTouchMetalVsWooden({ locale = 'fa' }) {
  return <EditorialNewsPage locale={locale} article={funTouchComparisonArticle} />
}
