import Image from 'next/image'
import {
  ArrowUpLeft,
  BadgeCheck,
  BookOpen,
  Boxes,
  Calculator as Calculate,
  ChartNoAxesCombined,
  CircleHelp,
  ClipboardCheck,
  Crosshair,
  Factory,
  FerrisWheel,
  GalleryHorizontal,
  Gamepad2,
  GitCompare,
  Hand,
  KeyRound,
  ListChecks,
  Map,
  Package,
  Route,
  ShieldCheck,
  Smile,
  Ticket,
  Users,
  Wallet,
  Waypoints,
  Monitor,
  Coins,
  DoorOpen,
  BookOpenCheck,
  Wrench,
  Lightbulb,
  Building2,
} from 'lucide-react'
import { Calculator, Checklist, Gallery, Prices, Selector } from './Tools'
import { Contact } from './Reader'
import { products, categories } from './custom/prices'
import s from './guide.module.css'
import press from './post.module.css'

const opening = {
  target: Crosshair,
  plan: Map,
  wallet: Wallet,
  ticket: Ticket,
  cube: Boxes,
  factory: Factory,
  kids: Smile,
  key: KeyRound,
  park: FerrisWheel,
  chart: ChartNoAxesCombined,
  team: Users,
  touch: Hand,
}
const icons = {
  calculator: Calculate,
  prices: Ticket,
  sessions: Calculate,
  payback: ChartNoAxesCombined,
  inspection: ClipboardCheck,
  experience: Gamepad2,
  'tool-title': Waypoints,
  roadmap: Route,
  'gallery-title': GalleryHorizontal,
  'products-title': Package,
  'comparison-title': GitCompare,
  comparison: GitCompare,
  'sec-0': ShieldCheck,
  safety: ShieldCheck,
  faq: CircleHelp,
  'faq-title': CircleHelp,
  packages: Package,
  'sec-1': Coins,
  'sec-2': Gamepad2,
  'sec-3': Building2,
  documents: ClipboardCheck,
  scenario: BookOpenCheck,
  decor: DoorOpen,
  electronics: Wrench,
  guide: BookOpenCheck,
  advantages: BadgeCheck,
  maze: Boxes,
  cinema: Monitor,
  vr: Gamepad2,
  projection: Lightbulb,
  technologies: Lightbulb,
  roi: Coins,
  'group-games': Users,
  design: Map,
  budget: Coins,
  warranty: ShieldCheck,
  equipment: Package,
  features: ListChecks,
  service: BadgeCheck,
  zones: Map,
  steps: Route,
}

function Percent({ value }) {
  const width = value.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace('٪', '%')
  return (
    <span className={s.percent}>
      {value}
      <i aria-hidden="true" style={{ '--percent': width }} />
    </span>
  )
}

function Block({ data, title }) {
  if (typeof data === 'string') return <p>{data}</p>
  if (data.heading) return <h3>{data.heading}</h3>
  if (data.checklist) return <Checklist items={data.checklist} />
  if (data.steps)
    return data.steps.map((step) => (
      <details className={s.step} key={step.title}>
        <summary>
          {step.title}
          <small>{step.duration}</small>
        </summary>
        <Block data={{ list: step.tasks }} />
      </details>
    ))
  if (data.list)
    return (
      <ul>
        {data.list.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    )
  if (data.facts)
    return (
      <dl className={s.facts}>
        {data.facts.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    )
  if (data.phone) return <Contact>{data.phone}</Contact>
  if (data.src)
    return (
      <figure>
        <Image
          src={data.src}
          alt={data.alt}
          width={1100}
          height={660}
          sizes="(max-width: 860px) 94vw, 780px"
        />
        {data.caption && <figcaption>{data.caption}</figcaption>}
      </figure>
    )
  if (data.href)
    return (
      <a className={s.inlineLink} href={data.href}>
        {data.label}
        <ArrowUpLeft size={18} />
      </a>
    )
  if (data.receipt) {
    const { title, lines, note } = data.receipt
    return (
      <div className={s.receipt}>
        <h3>{title}</h3>
        <dl>
          {lines.map(([label, amount]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{amount}</dd>
            </div>
          ))}
        </dl>
        <p>{note}</p>
      </div>
    )
  }
  if (data.table) {
    const [head, ...rows] = data.table
    return (
      <div className={s.tableWrap} role="region" aria-label={title} tabIndex={0}>
        <table>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th scope="col" key={i}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells], i) => (
              <tr key={i}>
                <th scope="row">{name}</th>
                {cells.map((cell, j) => (
                  <td key={j} data-label={head[j + 1]}>
                    {data.percentageColumn === j + 1 ? <Percent value={cell} /> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  if (data.summary)
    return (
      <ul className={s.summary}>
        {data.summary.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            {item.text}
          </li>
        ))}
      </ul>
    )
  if (data.products)
    return data.products.map((product) => (
      <a key={product.href} className={s.product} href={'/fa' + product.href}>
        <Image src={product.image} width={150} height={120} alt={product.alt} />
        <div>
          <h3>{product.title}</h3>
          <p>{product.text}</p>
        </div>
        <ArrowUpLeft />
      </a>
    ))
  if (data.faqs)
    return data.faqs.map((item) => (
      <details key={item.question}>
        <summary>{item.question}</summary>
        <p>{item.answer}</p>
      </details>
    ))
  if (data.tool === 'prices') return <Prices categories={categories} products={products} />
  if (data.tool) return <Calculator type={data.tool} />
  if (data.tabs) return <Selector tabs={data.tabs} />
  if (data.gallery) return <Gallery items={data.gallery} />
  return null
}

function Chapter({ section: { title, id, blocks }, icon }) {
  const HeadingIcon = icon || icons[id] || BookOpen
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <HeadingIcon aria-hidden="true" />
        {title}
      </h2>
      {blocks.map((data, i) => (
        <Block key={i} data={data} title={title} />
      ))}
    </section>
  )
}

export default function Story({ sections, html, icon }) {
  if (!sections) return <div className={press.cms} dangerouslySetInnerHTML={{ __html: html }} />
  return sections.map((section, i) => (
    <Chapter key={section.id} section={section} icon={i === 0 ? opening[icon] : null} />
  ))
}
