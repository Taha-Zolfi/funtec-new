import { choices } from './choices'
import { ArrowUpLeft } from 'lucide-react'
export const metadata = { title: 'سه طرح برای فان‌تک' }
export default function Index() {
  return (
    <main className="lab-index" dir="rtl" lang="fa">
      <img src="/logo.webp" width="82" height="82" alt="فان‌تک" />
      <h1>سه طرح برای فان‌تک</h1>
      <p>هر طرح را باز کنید و با دکمهٔ «طرح‌ها» بین نسخه‌ها جابه‌جا شوید.</p>
      <div>
        {choices.map(([id, title, sub, src], i) => (
          <a key={id} href={'/fa/lab/' + id}>
            <img alt="" src={src} />
            <section>
              <span>۰{'۱۲۳'[i]}</span>
              <h2>
                {title} <ArrowUpLeft />
              </h2>
              <p>{sub}</p>
            </section>
          </a>
        ))}
      </div>
    </main>
  )
}
