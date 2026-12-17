'use client'

import { useRef, useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import s from './landing.module.css'

export default function Shelf({ children, heading, previous, next, rtl }) {
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  useEffect(() => {
    const row = track.current
    let start = true,
      end = false
    function update() {
      const offset = Math.abs(row.scrollLeft)
      const atStart = offset < 2
      const atEnd = offset + row.clientWidth >= row.scrollWidth - 2
      if (atStart === start && atEnd === end) return
      start = atStart
      end = atEnd
      setEdges({ start, end })
    }
    const observer = new ResizeObserver(update)
    observer.observe(row)
    row.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      row.removeEventListener('scroll', update)
    }
  }, [])

  function slide(direction) {
    const row = track.current
    const width = Math.abs(row.children[1].offsetLeft - row.children[0].offsetLeft)
    row.scrollBy({ left: direction * (rtl ? -width : width) })
  }
  return (
    <>
      <div className={s.sectionHead}>
        {heading}
        <div className={s.controls}>
          <button type="button" aria-label={previous} disabled={edges.start} onClick={() => slide(-1)}>
            {rtl ? <ArrowRight /> : <ArrowLeft />}
          </button>
          <button type="button" aria-label={next} disabled={edges.end} onClick={() => slide(1)}>
            {rtl ? <ArrowLeft /> : <ArrowRight />}
          </button>
        </div>
      </div>
      <div className={s.shelf} ref={track}>
        {children}
      </div>
    </>
  )
}
