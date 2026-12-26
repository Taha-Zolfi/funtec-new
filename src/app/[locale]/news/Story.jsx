import { getUrl } from '@/lib/utils'
import Image from 'next/image'
import { ArrowUpLeft, Quote, ImageIcon } from 'lucide-react'
import { Calculator, Gallery, Prices, Selector } from './Tools'
import { Contact } from './Reader'
import { products, categories } from './custom/prices'
import s from './post.module.css'

function Block({ data, title }) {
  if (typeof data === 'string') return <p>{data}</p>
  if (data.speaker)
    return (
      <figure className={s.answer} data-accent={data.accent}>
        <figcaption>
          <Quote size={22} />
          {data.speaker}
        </figcaption>
        <blockquote>
          <p>{data.answer}</p>
        </blockquote>
      </figure>
    )
  if (data.archive)
    return (
      <details className={s.archive}>
        <summary>
          <ImageIcon size={20} />
          {data.label}
        </summary>
        <Image
          src={data.archive}
          width={data.width}
          height={data.height}
          sizes="(max-width: 760px) 90vw, 520px"
          alt={data.alt}
        />
      </details>
    )
  if (data.heading) return <h3>{data.heading}</h3>
  if (data.steps)
    return data.steps.map((step) => (
      <details key={step.title}>
        <summary>
          {step.title}، {step.duration}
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
      <a className={s.inlineLink} href={getUrl('fa', data.href)}>
        {data.label}
        <ArrowUpLeft size={18} />
      </a>
    )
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
                  <td key={j}>{cell}</td>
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
      <ul>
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
      <a key={product.href} className={s.product} href={getUrl('fa', product.href)}>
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

export default function Story({ sections, html }) {
  if (!sections) return <div className={s.cms} dangerouslySetInnerHTML={{ __html: html }} />
  return sections.map(({ title, id, blocks }) => (
    <section key={id} id={id} tabIndex={-1}>
      <h2>{title}</h2>
      {blocks.map((data, i) => (
        <Block key={i} data={data} title={title} />
      ))}
    </section>
  ))
}
