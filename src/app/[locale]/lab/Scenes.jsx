'use client'
import { useState, useRef } from 'react'
import {
  ArrowUpLeft,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Phone,
  Search,
  Menu as Bars,
  X,
  Layers,
  MoveLeft,
  Gamepad2,
  Maximize2,
  Users,
  Building2,
  Sparkles,
  ChevronLeft,
  Mouse,
  FerrisWheel,
  Joystick,
  Shuffle,
} from 'lucide-react'
import { choices } from './choices'
import { attractions as games, buyingNotes } from '../attractions'
import { cover, number } from '../studio/Kit'
import { Film } from '../home2/HeroSlider'
import { Viewer } from '../home2/Arcade'

const product = (g) => '/products/' + g.slug
const price = '/fa/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices'
const links = [
  ['#games', 'بازی‌ها'],
  ['/catalogue', 'کاتالوگ'],
  [price, 'لیست قیمت'],
  ['/news', 'مجله'],
  ['/about', 'درباره ما'],
  ['/fa/contact', 'تماس'],
]
export function Menu({ variant }) {
  const ref = useRef(),
    [q, edit] = useState(''),
    [mode, set] = useState('menu')
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/[\s\u200c-]/g, '')
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
  const matches = games.filter((g) => clean(g.fa + g.en + g.category).includes(clean(q)))
  function show(type) {
    edit('')
    set(type)
    ref.current.showModal()
    if (type === 'search') requestAnimationFrame(() => ref.current.querySelector('input')?.focus())
  }
  return (
    <header className="lx-nav">
      <div className="lx-width">
        <a href="#top">
          <img className="original" alt="فان تک" src="/logo.webp" width="70" height="70" />
        </a>
        <nav>
          {links.map(([href, t]) => (
            <a href={href} key={href}>
              {t}
            </a>
          ))}
        </nav>
        <button className="lx-search" onClick={() => show('search')} aria-label="جستجو">
          <Search size={21} />
        </button>
        <a className="lx-call" href="/fa/contact">
          <Phone size={17} />
          {variant === 'plan' ? 'مشاوره پروژه' : 'مشاوره رایگان'}
        </a>
        <button className="lx-mobile" onClick={() => show('menu')} aria-label="منو">
          <Bars />
        </button>
      </div>
      <dialog
        className="lx-modal"
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current || e.target.closest('a')) ref.current.close()
        }}
      >
        <div>
          <button onClick={() => ref.current.close()} aria-label="بستن">
            <X />
          </button>
          {mode === 'search' ? (
            <>
              <label>
                <Search />
                <input
                  placeholder="نام بازی را بنویسید"
                  aria-label="جستجوی بازی"
                  value={q}
                  onChange={(e) => edit(e.target.value)}
                />
              </label>
              {matches.map((g) => (
                <a key={g.en} href={product(g)}>
                  <img alt="" src={cover(g)} />
                  {g.fa}
                  <ArrowUpLeft />
                </a>
              ))}
              {!matches.length && <p>بازی دیگری جستجو کنید.</p>}
            </>
          ) : (
            links.map(([href, t]) => (
              <a key={href} href={href}>
                {t}
                <ArrowUpLeft />
              </a>
            ))
          )}
        </div>
      </dialog>
    </header>
  )
}

export function Switcher({ variant }) {
  return (
    <details
      className="lx-switch"
      onKeyDown={(e) => {
        if (e.key === 'Escape') e.currentTarget.open = false
      }}
    >
      <summary>
        <Layers size={16} /> طرح‌ها
      </summary>
      <nav>
        {choices.map(([id, t], i) => (
          <a key={id} href={'/fa/lab/' + id} aria-current={variant === id ? 'page' : undefined}>
            {number(i + 1)}　{t}
          </a>
        ))}
        <a href="/fa/lab">مقایسهٔ طرح‌ها</a>
      </nav>
    </details>
  )
}

const reels = [
  [
    2,
    '/lab/film.webp',
    'از میان نور',
    'عبور کن',
    'طراحی و تولید تجهیزات شهربازی، از مسیرهای لیزری تا زمین‌های بازی گروهی.',
  ],
  [
    3,
    '/escaperoom_hero.webp',
    'ردّ سرنخ را',
    'دنبال کن',
    'سناریو، معما و دکور اتاق فرار را متناسب با فضای مجموعهٔ شما طراحی می‌کنیم.',
  ],
  [
    1,
    '/basketball-arcade-hero.webp',
    'رکوردت را',
    'بشکن',
    'بسکتبال آرکید با امتیازشمار دیجیتال برای رقابت‌های کوتاه و پرهیجان.',
  ],
]
export function Cinema() {
  const [scene, set] = useState(0),
    start = useRef(null)
  const [idx, img, a, b, sub] = reels[scene],
    current = games[idx]
  const move = (n) => set((scene + n + reels.length) % reels.length)
  return (
    <>
      <section
        className="screen"
        onTouchStart={(e) => (start.current = e.touches[0])}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0]
          if (
            start.current &&
            Math.abs(t.clientX - start.current.clientX) >
              Math.max(65, Math.abs(t.clientY - start.current.clientY))
          )
            move(Math.sign(t.clientX - start.current.clientX))
        }}
      >
        <img key={img} className="frame" fetchPriority="high" src={img} alt="" />
        <div className="lx-width">
          <div className="cin-copy" key={idx} aria-live="polite">
            <a className="cin-kicker" href={product(current)}>
              <i /> {current.fa} <span>/</span>
              <b dir="ltr">{current.en.toUpperCase()}</b>
            </a>
            <h1>
              {a}
              <br />
              <em>{b}</em>
            </h1>
            <p>{sub}</p>
            <div className="cin-actions">
              <a className="lx-button" href={product(current)}>
                معرفی {current.fa} <ArrowUpLeft />
              </a>
              <Film locale="fa" />
            </div>
          </div>
          <div className="cin-foot">
            <a href="#games">
              <Mouse size={18} /> کشف همهٔ بازی‌ها
            </a>
            <div dir="ltr">
              <button aria-label="قبلی" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <strong>{number(scene + 1)}</strong>
              <span>
                {reels.map(([i], j) => (
                  <button
                    key={i}
                    aria-label={games[i].fa}
                    aria-pressed={scene === j}
                    onClick={() => set(j)}
                  />
                ))}
              </span>
              03
              <button aria-label="بعدی" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="lx-width lx-block" id="games">
        <div className="lx-title">
          <h2>هر بازی، یک دنیا</h2>
          <a href="/products">
            تمام محصولات <MoveLeft />
          </a>
        </div>
        <div className="cin-grid">
          {[0, 1, 3, 5, 4].map((i) => (
            <a href={product(games[i])} key={i}>
              <img loading="lazy" src={cover(games[i])} alt="" />
              <div>
                <small dir="ltr">{games[i].en}</small>
                <h3>{games[i].fa}</h3>
              </div>
              <ArrowUpLeft />
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

const places = ['شهربازی سرپوشیده', 'مرکز خرید', 'خانهٔ بازی', 'مجموعهٔ تفریحی']
const groups = ['همهٔ سنین', 'کودکان', 'نوجوانان', 'بزرگسالان']
const space = ['هنوز مشخص نیست', 'کمتر از ۵۰ متر', '۵۰ تا ۱۵۰ متر', 'بیشتر از ۱۵۰ متر']
function picks([place, audience, area]) {
  const list = [
    [5, 1, 2, 0],
    [4, 8, 10, 5],
    [0, 2, 5, 1],
    [3, 6, 7, 0],
  ][audience]
  const venue = [
    [0, 1, 2, 5],
    [1, 8, 9, 10],
    [4, 8, 10, 5],
    [3, 7, 6, 0],
  ][place]
  const size = [[], [1, 8, 10, 9, 2], [5, 2, 3], [0, 4, 6, 7]][area]
  const score = (i) =>
    (list.includes(i) ? (audience ? 8 : 2) : 0) +
    (venue.includes(i) ? (audience ? 2 : 5) : 0) +
    (size.includes(i) ? (area === 1 ? 10 : 4) : 0)
  return games
    .map((g, i) => i)
    .filter((i) =>
      audience === 1
        ? [4, 5, 8, 10].includes(i)
        : audience === 3
          ? ![4, 8, 10].includes(i)
          : ![6, 7].includes(i),
    )
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3)
}
export function Planner() {
  const [values, change] = useState([0, 0, 0]),
    [result, save] = useState(null)
  const matches = result ? picks(result) : [0, 1, 2]
  const output = useRef()
  return (
    <>
      <div className="lx-width plan-start">
        <section className="plan-hero">
          <div>
            <div className="plan-tag">
              <FerrisWheel size={21} /> طراحی، تولید و راه‌اندازی شهربازی
            </div>
            <h1>
              شهربازی شما
              <br /> <em>از اینجا شروع می‌شه</em>
            </h1>
            <p>فضای مجموعه و مخاطبتون رو مشخص کنید تا برای شروع، سه بازی مناسب رو کنار هم ببینید.</p>
            <a href={price}>
              لیست قیمت تجهیزات ۱۴۰۵ <ArrowUpLeft size={19} />
            </a>
          </div>
          <img fetchPriority="high" src="/lab/mini.webp" alt="تصویرسازی سه‌بعدی شهربازی" />
        </section>
        <form
          className="plan-form"
          onSubmit={(e) => {
            e.preventDefault()
            save([...values])
            requestAnimationFrame(() => output.current?.scrollIntoView({ block: 'start' }))
          }}
        >
          {[
            [Building2, 'نوع مجموعه', places],
            [Users, 'گروه سنی', groups],
            [Maximize2, 'فضای در دسترس', space],
          ].map(([Icon, name, opts], i) => (
            <label key={name}>
              <span>
                <Icon size={18} />
                {name}
              </span>
              <select
                value={values[i]}
                onChange={(e) => change(values.map((v, j) => (j === i ? Number(e.target.value) : v)))}
              >
                {opts.map((t, j) => (
                  <option value={j} key={j}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </label>
          ))}
          <button className="lx-button">
            <Sparkles size={20} /> پیشنهاد بازی
          </button>
        </form>
      </div>
      <section ref={output} id="games" className="lx-width lx-block">
        <div className="lx-title">
          <h2>{result ? 'پیشنهاد برای مجموعهٔ شما' : 'با بازی‌ها آشنا بشید'}</h2>
          <a href="/products">
            همهٔ محصولات <ArrowLeft />
          </a>
        </div>
        {result && (
          <p role="status">
            {places[result[0]]}، {groups[result[1]]} · {space[result[2]]}
            <br />
            این انتخاب اولیه است. ابعاد دقیق و الزامات نصب را پیش از خرید با کارشناس بررسی کنید.
          </p>
        )}
        <div className="plan-list" key={matches.join('-')}>
          {matches.map((i) => {
            const g = games[i]
            return (
              <a key={i} href={product(g)}>
                <img src={cover(g)} alt="" loading="lazy" />
                <div>
                  <small>{g.category}</small>
                  <h3>
                    {g.fa}
                    <ArrowUpLeft />
                  </h3>
                  <p>{buyingNotes[g.slug]}</p>
                </div>
              </a>
            )
          })}
        </div>
        {result && (
          <button
            className="plan-reset"
            onClick={() => {
              save(null)
              change([0, 0, 0])
              document.querySelector('.plan-form').scrollIntoView({ block: 'center' })
            }}
          >
            انتخاب دوباره ↺
          </button>
        )}
      </section>
    </>
  )
}

const interests = [
  ['رقابت', 1],
  ['معما', 3],
  ['هیجان', 0],
  ['ترس', 6],
  ['سرعت', 5],
  ['کودک', 4],
]
export function Play() {
  const [game, pick] = useState(1),
    selected = games[game]
  const display = useRef()
  const random = () => {
    pick((game + 1 + Math.floor(Math.random() * (games.length - 1))) % games.length)
    display.current.scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <section className="lx-width play-intro">
        <div className="play-type">
          <div className="play-label">
            <i /> FUNTEC ARCADE <span>✦</span> 01
          </div>
          <h1>
            نوبتِ
            <br />
            <em>بازیته!</em>
          </h1>
          <p>از بسکتبال تا لیزرتگ، بازی بعدی شهربازی‌ت رو با فان‌تک انتخاب کن.</p>
          <div>
            <a href="#games" className="lx-button">
              <Joystick /> انتخاب بازی
            </a>
            <button onClick={random}>
              <Shuffle size={19} /> شانسی انتخاب کن
            </button>
          </div>
        </div>
        <figure>
          <img fetchPriority="high" src="/lab/bot.webp" alt="ربات بازیگوش فان‌تک" />
          <figcaption dir="ltr">★　PLAYER 01</figcaption>
        </figure>
      </section>
      <section className="lx-width play-picker" id="games" ref={display}>
        <div className="play-ribbon">
          <Gamepad2 /> چه سبکی دوست داری؟
        </div>
        <div className="play-options">
          {interests.map(([title, i]) => (
            <button aria-pressed={game === i} key={i} onClick={() => pick(i)}>
              {title}
            </button>
          ))}
          <button aria-label="تصادفی" onClick={random}>
            <Shuffle size={19} />
          </button>
        </div>
        <div className="play-game" key={selected.en} style={{ '--tone': selected.color }}>
          <div>
            <small dir="ltr">GAME　{number(game + 1)}　/　11</small>
            <h2>{selected.fa}</h2>
            <p>{buyingNotes[selected.slug]}</p>
            <a href={product(selected)} className="lx-button">
              جزئیات بازی
              <ArrowUpLeft />
            </a>
            {game === 1 && <Viewer locale="fa" />}
          </div>
          <img loading="lazy" src={game === 1 ? '/studio/dunk.webp' : cover(selected)} alt="" />
        </div>
        <div className="play-arrows">
          <button aria-label="قبلی" onClick={() => pick((game + 10) % 11)}>
            <ArrowRight />
          </button>
          <a href="/products">همهٔ بازی‌ها</a>
          <button aria-label="بعدی" onClick={() => pick((game + 1) % 11)}>
            <ArrowLeft />
          </button>
        </div>
      </section>
    </>
  )
}

export function Stories({ slides, variant }) {
  const [active, set] = useState(0),
    slide = slides[active]
  return (
    <section className="lx-width lx-block lx-stories">
      <div className="lx-title">
        <h2>
          {variant === 'plan'
            ? 'راهنمای انتخاب تجهیزات'
            : variant === 'play'
              ? 'مرحله‌های بعدی'
              : 'پشت صحنهٔ شهربازی'}
        </h2>
        <a href={price}>
          لیست قیمت <ArrowUpLeft />
        </a>
      </div>
      <div className="lx-scenes">
        <div>
          {slides.map((s, i) => (
            <button key={s.id} aria-pressed={active === i} onClick={() => set(i)}>
              <small>{number(i + 1)}</small>
              {s.title}
              <ChevronLeft size={17} />
            </button>
          ))}
        </div>
        <article key={slide.id}>
          <img loading="lazy" alt="" src={slide.image} />
          <div>
            <h3>{slide.title}</h3>
            <p>{slide.subtitle}</p>
            {['primary', 'secondary'].map(
              (k) =>
                slide[k + '_button_link'] && (
                  <a key={k} href={slide[k + '_button_link']}>
                    {slide[k + '_button_text']}
                    <ArrowUpLeft size={16} />
                  </a>
                ),
            )}
          </div>
        </article>
      </div>
    </section>
  )
}
