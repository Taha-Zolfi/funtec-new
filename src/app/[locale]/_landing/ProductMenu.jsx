'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Crosshair,
  Drama,
  FileDown,
  Sparkles,
  Waypoints,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import m from './menu.module.css'

function Basketball() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="m5.3 5.3 13.4 13.4M5.3 18.7 18.7 5.3M3 10a9 9 0 0 1 11 11M10 3a9 9 0 0 0 11 11" />
    </svg>
  )
}

const sets = {
  tag: {
    icon: Crosshair,
    hero: 'lasertag-vest',
    prop: 'lasertag-phaser',
    backdrop: '/laser-tag-mega-arena.webp',
    accent: '#72d9ff',
    light: '#2258ff',
  },
  maze: {
    icon: Waypoints,
    hero: 'lasermaze-cube',
    prop: 'lasermaze-node',
    backdrop: '/laser-maze-detail.webp',
    accent: '#61ffbd',
    light: '#009d64',
  },
  basket: {
    icon: Basketball,
    hero: 'group-basketball',
    prop: 'group-trophy',
    backdrop: '/basketball-action.webp',
    accent: '#ffd272',
    light: '#fc6f16',
  },
  door: {
    icon: Drama,
    hero: 'horror-mask',
    prop: 'horror-lantern',
    backdrop: '/horror-tunnel-entrance.webp',
    accent: '#ff8f91',
    light: '#c31a3b',
  },
}

function Scene({ set, item, Arrow }) {
  return (
    <span className={m.scene} aria-hidden="true">
      <Image
        src={set.backdrop}
        alt=""
        width={520}
        height={450}
        sizes="(max-width: 600px) 320px, 465px"
        className={m.backdrop}
      />
      <span className={m.spotlight} />
      <span className={m.stage} dir="ltr">
        <span className={m.orbit} />
        <Image
          src={'/images/landing/' + set.hero + '.webp'}
          alt=""
          width={290}
          height={290}
          sizes="(max-width: 760px) 96px, 267px"
          className={m.hero}
        />
        <Image
          src={'/images/landing/' + set.prop + '.webp'}
          alt=""
          width={162}
          height={162}
          sizes="(max-width: 760px) 54px, 156px"
          className={m.prop}
        />
      </span>
      <span className={m.caption}>
        <span>
          <b>{item.name}</b>
          <span>{item.short_description}</span>
        </span>
        <Arrow />
      </span>
    </span>
  )
}

export default function ProductMenu({ locale, products, nav, featured }) {
  const [index, select] = useState(0)
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  const Launch = locale === 'en' ? ArrowUpRight : ArrowUpLeft
  return (
    <div className={m.panel}>
      <div className={m.frame}>
        <div className={m.sidebar}>
          <div className={m.label}>
            <Sparkles size={16} />
            {featured}
          </div>
          <div className={m.list}>
            {products.map((item, i) => {
              const set = sets[item.art]
              const Icon = set.icon
              return (
                <a
                  key={item.slug}
                  href={getUrl(locale, '/products/' + item.slug)}
                  className={m.product}
                  data-active={index === i}
                  data-art={item.art}
                  style={{ '--accent': set.accent, '--light': set.light, '--i': i }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') select(i)
                  }}
                  onFocus={() => select(i)}
                >
                  <span className={m.row}>
                    <Icon />
                    {item.name}
                    <Arrow />
                  </span>
                  <Scene set={set} item={item} Arrow={Launch} />
                </a>
              )
            })}
          </div>
          <div className={m.actions}>
            <a className={m.all} href={getUrl(locale, '/products')}>
              {nav.all}
              <Arrow size={18} />
            </a>
            <a href="/funtec-products.pdf">
              <FileDown size={19} />
              {nav.catalogue} <bdi>PDF</bdi>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
