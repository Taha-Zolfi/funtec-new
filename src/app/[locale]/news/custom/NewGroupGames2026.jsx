import EditorialNewsPage from './EditorialNewsPage'
import { groupGamesArticle } from './groupGamesData'

export default function NewGroupGames2026({ locale = 'fa' }) {
  return <EditorialNewsPage locale={locale} article={groupGamesArticle} />
}
