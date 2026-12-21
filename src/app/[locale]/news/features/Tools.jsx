'use client'

import { useEffect, useState } from 'react'
import { ArrowUpLeft, Check, Clock3, Dices, Grid2X2, RotateCcw } from 'lucide-react'
import s from './features.module.css'

const format = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 })
const fa = (number) => format.format(number)
const money = (number) => fa(number) + ' میلیون تومان'
const amount = (value) => Number(value) || 0

function Field({ label, value, change, max = 10000000, step = 'any' }) {
  return (
    <label className={s.field}>
      <span>{label}</span>
      <input type="number" inputMode="decimal" min="0" max={max} step={step} value={value}
        onChange={(event) => {
          const raw = event.target.value
          change(raw === '' ? '' : Math.min(max, Math.max(0, Number(raw))))
        }} />
    </label>
  )
}

function Options({ label, options, value, change }) {
  return (
    <fieldset className={s.options}>
      <legend>{label}</legend>
      <div>
        {options.map(([id, name]) => (
          <button type="button" key={id} aria-pressed={id === value} onClick={() => change(id)}>{name}</button>
        ))}
      </div>
    </fieldset>
  )
}

function Result({ label, value, children }) {
  return (
    <div className={s.result}>
      <span>{label}</span>
      <output>{value}</output>
      {children && <small>{children}</small>}
    </div>
  )
}

const plans = {
  100: { width: 10, depth: 10, zones: [36, 27, 24, 13] },
  200: { width: 10, depth: 20, zones: [65, 50, 55, 30] },
  300: { width: 15, depth: 20, zones: [90, 75, 90, 45] },
}
const zones = [
  ['بازی شاخص', 'فضای دستگاه، محل ایستادن بازیکن و دسترسی سرویس را در این ناحیه بررسی کنید.'],
  ['بازی‌های کوتاه', 'ترکیبی از بازی‌های سریع و نوبتی را آزمایش کنید تا صف در سراسر سالن پخش شود.'],
  ['صف و گردش', 'فضای صف و عبور بر اساس نقشه و ضوابط محل تعیین می‌شود. در دید مستقیم پذیرش نگه دارید.'],
  ['پذیرش و خدمات', 'پذیرش، فضای همراه و انبار سبک را نزدیک ورودی بررسی کنید. سرویس‌ها را طبق نقشه واقعی جانمایی کنید.'],
]

function Studio() {
  const [size, setSize] = useState(100)
  const [zone, setZone] = useState(0)
  const [budget, setBudget] = useState([700, 250, 300, 180])
  const plan = plans[size]
  // Each rectangle occupies exactly its conceptual share of the plan.
  const row = plan.zones[0] + plan.zones[1]
  const labels = ['خرید و نصب دستگاه', 'آماده‌سازی سالن', 'رهن ملک', 'ذخیره نقدی']
  return (
    <div className={s.toolGrid}>
      <div>
        <Options label="متراژ فرضی سالن" options={Object.keys(plans).map((n) => [+n, fa(+n) + ' متر'])} value={size} change={setSize} />
        <div className={s.planLabel}><Grid2X2 size={16} aria-hidden="true" /> پلان مفهومی · {fa(plan.width)} × {fa(plan.depth)} متر</div>
        <div className={s.plan} style={{ gridTemplateRows: row + 'fr ' + (size - row) + 'fr' }}>
          {[0, 2].map((first) => (
            <div key={first} style={{ gridTemplateColumns: plan.zones[first] + 'fr ' + plan.zones[first + 1] + 'fr' }}>
              {zones.slice(first, first + 2).map(([label], offset) => {
                const index = first + offset
                return <button type="button" key={label} data-zone={index} aria-pressed={zone === index} onClick={() => setZone(index)}>
                  <strong>{label}</strong><span>{fa(plan.zones[index])} م²</span>
                </button>
              })}
            </div>
          ))}
        </div>
        <p className={s.zoneDetail} aria-live="polite"><strong>{zones[zone][0]}</strong> · {zones[zone][1]}</p>
      </div>
      <div className={s.inset}>
        <h3>سرمایه اولیه</h3>
        <p className={s.note}>مبالغ نمونه به میلیون تومان</p>
        <div className={s.fields}>{labels.map((label, index) => (
          <Field key={label} label={label} value={budget[index]} change={(value) => setBudget((prev) => prev.map((item, i) => i === index ? value : item))} />
        ))}</div>
        <Result label="نقدینگی لازم برای شروع" value={money(budget.reduce((acc, value) => acc + amount(value), 0))}>رهن و ذخیره نقدی هم در جمع آمده‌اند.</Result>
      </div>
    </div>
  )
}

const inspections = [
  'شماره سریال و مدارک مالکیت بررسی شد',
  'تکنسین، یک چرخه کامل را بررسی کرد',
  'هزینه تعمیر اولیه و حمل مکتوب است',
  'قطعات و پشتیبانی قابل استعلام‌اند',
  'شرط تحویل و آزمون پس از نصب مشخص است',
]
const costLabels = ['قیمت خرید', 'حمل، نصب و تعمیر اولیه', 'سرویس سالانه', 'روز توقف در سال', 'ارزش فروش در پایان']
const sampleCosts = [[880, 50, 25, 4, 280], [540, 100, 70, 18, 140]]
const totalCost = (row, years, lost) => {
  const [price, setup, upkeep, downtime, resale] = row.map(amount)
  return price + setup + years * (upkeep + downtime * amount(lost)) - resale
}

function Ledger() {
  const [years, setYears] = useState(3)
  const [loss, setLoss] = useState(3)
  const [costs, setCosts] = useState(sampleCosts)
  const [checked, setChecked] = useState([])
  const [newCost, usedCost] = costs.map((row) => totalCost(row, years, loss))
  const diff = Math.abs(newCost - usedCost)
  return (
    <>
      <div className={s.ledgerTop}>
        <Options label="دوره مقایسه" options={[[1, '۱ سال'], [3, '۳ سال'], [5, '۵ سال']]} value={years} change={setYears} />
        <Field label="حاشیه فروش از دست‌رفته در هر روز توقف" value={loss} change={setLoss} />
      </div>
      <div className={s.comparison}>
        {costs.map((row, column) => (
          <fieldset key={column} className={s.inset}>
            <legend>{column === 0 ? 'دستگاه نو' : 'دستگاه دست دوم'}</legend>
            <div className={s.fields}>{row.map((value, index) => (
              <Field key={costLabels[index]} label={costLabels[index]} value={value} max={index === 3 ? 365 : undefined}
                change={(next) => setCosts((prev) => prev.map((values, i) => i === column ? values.map((v, j) => j === index ? next : v) : values))} />
            ))}</div>
            <Result label="هزینه مالکیت در دوره انتخابی" value={money(column === 0 ? newCost : usedCost)} />
          </fieldset>
        ))}
      </div>
      <p className={s.verdict} role="status">{diff < 0.05 ? 'هزینه دو گزینه در این سناریو برابر است.' : (newCost < usedCost ? 'نو' : 'دست دوم') + ' در این سناریو ' + money(diff) + ' هزینه کمتری دارد.'}</p>
      <fieldset className={s.checklist}>
        <legend>چک‌لیست بازدید · <output>{fa(checked.length)} از {fa(inspections.length)}</output></legend>
        {inspections.map((label, index) => (
          <label key={label}>
            <input type="checkbox" checked={checked.includes(index)} onChange={(event) => {
              const on = event.target.checked
              setChecked((prev) => on ? [...prev, index] : prev.filter((i) => i !== index))
            }} />
            {label}
          </label>
        ))}
      </fieldset>
    </>
  )
}

const agePacks = {
  early: ['۲ تا ۴ سال', ['بازی نرم کم‌ارتفاع', 'قطعات درشت برای ساخت‌وساز', 'فضای آرام با دید اپراتور']],
  school: ['۵ تا ۸ سال', ['بازی نوبتی مهارتی', 'فضای نقش‌آفرینی', 'یک ایستگاه گروهی']],
  mixed: ['گروه سنی ترکیبی', ['ناحیه نرم جداگانه', 'بازی نوبتی برای سن بالاتر', 'فضای منعطف برای فعالیت گروهی']],
}
const kidCosts = ['بودجه تجهیزات', 'کف‌سازی به ازای هر متر', 'سایر هزینه‌های آماده‌سازی', 'رهن ملک', 'هزینه ماهانه مجموعه', 'ماه‌های ذخیره نقدی']

function Playroom() {
  const [size, setSize] = useState(120)
  const [age, setAge] = useState('early')
  const [inputs, setInputs] = useState([380, 0.8, 120, 250, 80, 3])
  const [equipment, flooring, setup, deposit, overhead, months] = inputs.map(amount)
  const room = amount(size)
  const opening = equipment + room * flooring + setup
  const reserve = overhead * months
  return (
    <div className={s.toolGrid}>
      <div>
        <Options label="گروه سنی هدف" options={Object.entries(agePacks).map(([id, [label]]) => [id, label])} value={age} change={setAge} />
        <div className={s.pack}>
          <h3>پیشنهاد برای خرید مرحله اول</h3>
          <ul>{agePacks[age][1].map((label) => <li key={label}><Check size={18} aria-hidden="true" />{label}</li>)}</ul>
          <p>سن مجاز و فضای نصب را از سازنده بگیرید. در فضای جمع‌وجور می‌توانید با دو فعالیت شروع کنید و مورد سوم را پس از مشاهده تقاضا اضافه کنید.</p>
        </div>
        <div className={s.budgetResults}>
          <Result label="آماده‌سازی و تجهیزات" value={money(opening)} />
          <Result label="رهن" value={money(deposit)} />
          <Result label="ذخیره نقدی" value={money(reserve)} />
        </div>
      </div>
      <div className={s.inset}>
        <h3>بودجه شما</h3>
        <p className={s.note}>مبالغ نمونه به میلیون تومان</p>
        <div className={s.fields}>
          <Field label="متراژ کف‌سازی" value={size} change={setSize} max={10000} />
          {kidCosts.map((label, index) => <Field key={label} label={label} value={inputs[index]} max={index === 5 ? 24 : undefined}
            change={(value) => setInputs((prev) => prev.map((item, i) => i === index ? value : item))} />)}
        </div>
        <Result label="جمع نقدینگی لازم" value={money(opening + deposit + reserve)} />
      </div>
    </div>
  )
}

// All business models use the same units per sale. For an escape room a
// sale can be a booking. Other venues can use a ticket or a game session.
const models = [
  ['لیزرتگ', [2200, 1800, 250, 40, 100]],
  ['اتاق فرار', [1600, 180, 1100, 200, 80]],
  ['خانه بازی', [1150, 1500, 160, 25, 95]],
  ['گیم‌سنتر', [1300, 2700, 95, 10, 85]],
  ['شهربازی سرپوشیده', [3500, 3300, 180, 35, 155]],
]
const metrics = ['سرمایه اولیه (میلیون تومان)', 'ظرفیت فروش ماهانه', 'دریافتی هر فروش (هزار تومان)', 'هزینه مستقیم هر فروش (هزار تومان)', 'هزینه ثابت ماهانه (میلیون تومان)']

function forecast(data, occupancy) {
  const [capital, capacity, price, variable, fixed] = data.map(amount)
  const margin = (price - variable) / 1000
  const net = Math.floor(capacity * amount(occupancy) / 100) * margin - fixed
  const fill = capacity > 0 && margin > 0 ? Math.ceil(fixed / margin - 1e-9) / capacity * 100 : null
  return { net, fill, payback: net > 0.00001 ? capital / net : null }
}

function Market() {
  const [active, setActive] = useState(0)
  const [occupancy, setOccupancy] = useState(50)
  const [scenarios, setScenarios] = useState(models.map(([, data]) => data))
  const rows = scenarios.map((data) => forecast(data, occupancy))
  const { net, fill, payback } = rows[active]
  return (
    <>
      <Options label="مدل کسب‌وکار" options={models.map(([name], index) => [index, name])} value={active} change={setActive} />
      <div className={s.toolGrid}>
        <div className={s.inset}>
          <div className={s.fields}>{metrics.map((label, index) => <Field key={label} label={label} value={scenarios[active][index]}
            step={index === 1 ? 1 : 'any'}
            change={(next) => setScenarios((prev) => prev.map((row, i) => i === active ? row.map((value, j) => j === index ? next : value) : row))} />)}</div>
          <label className={s.range}>
            <span>نرخ اشغال در سناریوی مشترک <b>{fa(occupancy)}٪</b></span>
            <input type="range" min="0" max="100" step="1" value={occupancy} aria-valuetext={fa(occupancy) + ' درصد'}
              onChange={(event) => setOccupancy(Number(event.target.value))} />
          </label>
        </div>
        <div className={s.marketResults}>
          <Result label="مازاد عملیاتی ماهانه" value={money(Math.abs(net) < 0.05 ? 0 : net)}>پیش از مالیات و تأمین مالی</Result>
          <Result label="نرخ اشغال لازم برای سربه‌سر" value={fill == null ? 'قابل محاسبه نیست' : fa(fill) + '٪'}>
            {fill > 100 && 'ظرفیت این مدل برای جبران هزینه ثابت کافی نیست.'}
          </Result>
          <Result label="زمان بازگشت ساده" value={payback == null ? 'مازاد مثبت ندارد' : fa(payback) + ' ماه'} />
        </div>
      </div>
      <div className={s.modelComparison}>
        <h3>مقایسه مازاد عملیاتی در اشغال {fa(occupancy)}٪</h3>
        <ul>{models.map(([name], index) => {
          const net = rows[index].net
          const max = Math.max(1, ...rows.map((row) => Math.abs(row.net)))
          return <li key={name}>
            <span>{name}</span>
            <div className={s.bar} aria-hidden="true"><i data-loss={net < 0} style={{ width: Math.abs(net) / max * 100 + '%' }} /></div>
            <strong>{money(Math.abs(net) < 0.05 ? 0 : net)}</strong>
          </li>
        })}</ul>
      </div>
    </>
  )
}

const games = [
  { title: 'پانتومیم یلدایی', players: 3, age: 6, seconds: 45, rule: 'موضوع کارت را بدون صحبت اجرا کنید. تیم شما تا پایان وقت فرصت حدس دارد.',
    cards: ['قاچ‌کردن هندوانه', 'پیداکردن یک انار ترش', 'جمع‌کردن برگ‌های پاییزی', 'تکان‌دادن کرسی با پا', 'نگاه‌کردن به اولین برف'] },
  { title: 'قصه دور سفره', players: 2, age: 4, seconds: 60, rule: 'با موضوع کارت یک جمله بسازید. نفر بعدی یک جمله به قصه اضافه کند.',
    cards: ['اناری که حرف می‌زد', 'طولانی‌ترین شب سال در یک روستا', 'مهمانی برای ماه', 'پیداشدن یک نامه کنار سفره', 'هندوانه‌ای که خوابش نمی‌برد'] },
  { title: 'رنگ‌یاب', players: 2, age: 4, seconds: 30, rule: 'از جایی که نشسته‌اید یک چیز با رنگ کارت پیدا کنید و اسمش را بگویید.',
    cards: ['قرمز اناری', 'سبز تیره', 'زرد روشن', 'سفید برفی', 'نارنجی'] },
  { title: 'کلمه ممنوعه', players: 4, age: 9, seconds: 45, rule: 'واژه اول را توضیح دهید. واژه‌های بعد از خط تیره را در توضیح به کار نبرید.',
    cards: ['انار — دانه، قرمز', 'فال — حافظ، کتاب', 'هندوانه — تابستان، قاچ', 'کرسی — گرم، لحاف', 'پسته — سبز، آجیل'] },
]

function Yalda() {
  const [people, setPeople] = useState(4)
  const [age, setAge] = useState(9)
  const [choice, setChoice] = useState(0)
  const [card, setCard] = useState(0)
  const [deadline, setDeadline] = useState(null)
  const [remaining, setRemaining] = useState(45)
  const eligible = games.filter((game) => game.players <= people && game.age <= age)
  const game = eligible[choice] || eligible[0]
  useEffect(() => {
    if (deadline === null) return
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(seconds)
      if (seconds === 0) setDeadline(null)
    }
    const timer = setInterval(tick, 150)
    return () => clearInterval(timer)
  }, [deadline])

  function select(index, selectedGame) {
    setChoice(index)
    setCard(0)
    setDeadline(null)
    setRemaining(selectedGame.seconds)
  }

  return (
    <div className={s.toolGrid}>
      <div>
        <Options label="تعداد بازیکنان" options={[[2, '۲ نفر'], [3, '۳ نفر'], [4, '۴ نفر یا بیشتر']]} value={people} change={(n) => {
          setPeople(n)
          select(0, games.find((game) => game.players <= n && game.age <= age))
        }} />
        <Options label="سن کوچک‌ترین بازیکن" options={[[4, '۴ تا ۵'], [6, '۶ تا ۸'], [9, '۹ سال به بالا']]} value={age} change={(n) => {
          setAge(n)
          select(0, games.find((game) => game.players <= people && game.age <= n))
        }} />
        <Options label="بازی مناسب جمع" options={eligible.map(({ title }, index) => [index, title])} value={choice} change={(index) => select(index, eligible[index])} />
        <p>{game.rule}</p>
      </div>
      <div className={s.gameCard}>
        <Dices size={26} aria-hidden="true" />
        <span>{game.title}</span>
        <strong aria-live="polite">{game.cards[card]}</strong>
        <div className={s.clock}>
          <Clock3 size={17} aria-hidden="true" /> <span role="timer" aria-label="ثانیه باقی‌مانده">{fa(remaining)} ثانیه</span>
          {remaining === 0 && <span role="status">وقت تمام شد</span>}
        </div>
        <div className={s.actionRow}>
          <button type="button" className={s.primary} onClick={() => {
            setRemaining(game.seconds)
            setDeadline(Date.now() + game.seconds * 1000)
          }} disabled={deadline !== null}>شروع زمان</button>
          <button type="button" className={s.secondary} onClick={() => {
            setCard((prev) => (prev + 1 + Math.floor(Math.random() * (game.cards.length - 1))) % game.cards.length)
            setDeadline(null)
            setRemaining(game.seconds)
          }}><RotateCcw size={15} aria-hidden="true" /> کارت تازه</button>
        </div>
      </div>
    </div>
  )
}

export function ShareGame() {
  const [status, setStatus] = useState('')
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href.split('#')[0] })
      else {
        await navigator.clipboard.writeText(location.href.split('#')[0])
        setStatus('پیوند بازی کپی شد')
      }
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('پیوند را از نوار نشانی مرورگر بردارید.')
    }
  }
  return <div><button type="button" className={s.secondary} onClick={share}>اشتراک‌گذاری بازی <ArrowUpLeft size={17} aria-hidden="true" /></button><small role="status">{status}</small></div>
}

const tools = { studio: Studio, ledger: Ledger, playroom: Playroom, market: Market, yalda: Yalda }
export default function GuideTool({ kind }) {
  const Tool = tools[kind]
  return <Tool />
}
