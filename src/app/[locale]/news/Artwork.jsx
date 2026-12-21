import Image from 'next/image'
import s from './guide.module.css'

export function Prop({ name, className, priority = false }) {
  return (
    <Image
      src={'/images/landing/' + name + '.webp'}
      alt=""
      width={600}
      height={600}
      unoptimized
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  )
}

function Pattern({ motif }) {
  if (motif === 'beams')
    return (
      <g transform="rotate(-23 300 230)">
        {[70, 96, 357, 379, 416].map((y, index) => (
          <path key={y} d={'M-150 ' + y + ' h900'} stroke="url(#laser)" strokeWidth={index % 2 ? 1 : 3} />
        ))}
      </g>
    )
  if (motif === 'grid')
    return (
      <g opacity=".42">
        {[60, 120, 420, 540].map((x) => (
          <path key={x} d={'M' + x + ' 0v460'} strokeDasharray="3 5" />
        ))}
        {[65, 395].map((y) => (
          <path key={y} d={'M0 ' + y + 'h600'} />
        ))}
        <path
          d="M50 65h20m-10 -10v20M530 395h20m-10 -10v20M50 395h20m-10 -10v20M530 65h20m-10 -10v20"
          strokeWidth="3"
        />
      </g>
    )
  if (motif === 'tiles')
    return [0, 1, 2, 3].map((i) => (
      <path
        key={i}
        d="M 0 -41 l36 20 v42 l-36 20 -36 -20 v-42Z"
        transform={'translate(' + (90 + 75 * i) + ' 53)'}
        opacity=".55"
      />
    ))
  if (motif === 'target')
    return <path strokeWidth="4" d="M22 104V49H77 M523 49h55v55 M22 356v55h55 M523 411h55v-55" />
  if (motif === 'dots')
    return (
      <circle
        cx="300"
        cy="230"
        r="220"
        strokeWidth="5"
        strokeDasharray="1 19"
        strokeLinecap="round"
        opacity=".6"
      />
    )
  return (
    <g transform="rotate(-20 300 230)">
      <ellipse cx="300" cy="230" rx="310" ry="134" opacity=".44" />
      <ellipse cx="300" cy="230" rx="332" ry="150" opacity=".3" strokeDasharray="5 9" />
      <circle cx="40" cy="157" r="5" fill="currentColor" />
    </g>
  )
}

export default function Artwork({ edition: { art, detail, motif }, children }) {
  return (
    <div className={s.scene} data-motif={motif}>
      <div className={art ? s.backdrop : s.photo}>{children}</div>
      <svg className={s.pattern} viewBox="0 0 600 460" fill="none" stroke="currentColor" aria-hidden="true">
        <defs>
          <linearGradient id="laser" gradientUnits="userSpaceOnUse" x1="-150" x2="750">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".35" stopColor="currentColor" />
            <stop offset=".67" stopColor="var(--glow)" />
            <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
          </linearGradient>
          <path
            id="spark"
            fill="currentColor"
            stroke="none"
            d="M0 -16Q1 -1 12 0Q1 1 0 16Q-1 1 -12 0Q-1 -1 0 -16"
          />
        </defs>
        <Pattern motif={motif} />
        <use href="#spark" transform="translate(95 126)" />
        <use href="#spark" transform="translate(532 104) scale(.66)" />
        <use href="#spark" transform="translate(487 365) scale(1.25)" />
        <use href="#spark" transform="translate(132 324) scale(.55)" />
      </svg>
      {art && <Prop name={art} className={s.object} priority />}
      {detail && <Prop name={detail} className={s.detail} priority />}
    </div>
  )
}
