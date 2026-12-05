import type React from 'react'
import { useEffect, useState, type RefObject } from 'react'
import './SectionRail.css'

interface Section {
  id: string
  title: string
  level: number
}

interface SectionRailProps {
  // Element holding the rendered post; its h1–h4 headings become the sections.
  contentRef: RefObject<HTMLElement | null>
}

// Where a heading sits after jumping to it: just below the sticky header (same as the headings' scroll-margin-top).
const HEADING_OFFSET = 80

// The scroll position that "reaches" each section. Normally that's the position that puts its heading at
// HEADING_OFFSET, but headings near the end of the page can't scroll that far up, so their positions are
// squeezed into the last half-screen of scrolling. Clicking a section scrolls to exactly its position, and the
// active section is the last one whose position has been reached, so the two always agree.
const sectionTargets = (sections: Section[]): number[] => {
  const raw = sections.map((s) => {
    const el = document.getElementById(s.id)
    return el ? el.getBoundingClientRect().top + window.scrollY - HEADING_OFFSET : 0
  })
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const last = raw[raw.length - 1]
  if (last <= maxScroll) return raw
  const start = Math.max(0, maxScroll - window.innerHeight / 2)
  return raw.map((t) => (t <= start ? t : start + ((t - start) * (maxScroll - start)) / (last - start)))
}

// Notion-style section indicator: a column of bars on the right edge that expands into a list of titles on hover.
export const SectionRail: React.FC<SectionRailProps> = ({ contentRef }) => {
  const [sections, setSections] = useState<Section[]>([])
  const [activeId, setActiveId] = useState<string>()

  // The post body is lazy-loaded, so watch the container until the headings show up.
  useEffect(() => {
    const root = contentRef.current
    if (!root) return
    const read = () => {
      const headings = root.querySelectorAll<HTMLHeadingElement>(
        '.prose h1[id], .prose h2[id], .prose h3[id], .prose h4[id]',
      )
      setSections(Array.from(headings, (h) => ({ id: h.id, title: h.textContent ?? '', level: Number(h.tagName[1]) })))
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [contentRef])

  useEffect(() => {
    if (sections.length === 0) return
    const update = () => {
      const targets = sectionTargets(sections)
      let current = sections[0].id
      // 2px of slack for sub-pixel rounding of the scroll position.
      targets.forEach((t, i) => {
        if (t <= window.scrollY + 2) current = sections[i].id
      })
      setActiveId(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  if (sections.length < 2) return null

  const go = (e: React.MouseEvent, index: number) => {
    e.preventDefault()
    const id = sections[index].id
    window.scrollTo({ top: sectionTargets(sections)[index], behavior: 'smooth' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <nav className="section-rail d-none d-xl-block position-fixed" aria-label="On this page">
      <ul className="section-rail__bars list-unstyled m-0 d-flex flex-column align-items-end">
        {sections.map((s) => (
          <li key={s.id} className={`section-rail__bar section-rail__bar--h${s.level}${s.id === activeId ? ' is-active' : ''}`} />
        ))}
      </ul>
      <ul className="section-rail__panel list-unstyled m-0 rounded-3 bg-body-tertiary border">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={(e) => go(e, i)}
              className={`section-rail__link section-rail__link--h${s.level} d-block text-decoration-none text-truncate${s.id === activeId ? ' is-active' : ''}`}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
