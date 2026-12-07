import { useEffect, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { CHAPTERS, CONTACT, waLink } from '../data'
import { useTheme } from '../hooks'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from './icons'

const START_MSG = 'مرحبًا محمد، أريد أن أبدأ مشروعًا معك.'
const pad = (n: number) => String(n).padStart(2, '0')

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="هيم — الصفحة الرئيسية">
      <span className="logo-mark" aria-hidden="true" />
    </a>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleClick}
      aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الغامق'}
      aria-pressed={isDark}
    >
      <span className={`tt-seg${!isDark ? ' is-on' : ''}`}><SunIcon /></span>
      <span className={`tt-seg${isDark ? ' is-on' : ''}`}><MoonIcon /></span>
    </button>
  )
}

type TimelineProps = { progress: number; active: string | null; variant: 'hero' | 'bar' }

/** The chapter timeline: a ruler with a red playhead that follows scroll, and chapters as navigation. */
export function Timeline({ progress, active, variant }: TimelineProps) {
  return (
    <nav className={`timeline timeline-${variant}`} aria-label="فصول الصفحة">
      <div className="tl-ruler" aria-hidden="true">
        <span className="tl-playhead" style={{ insetInlineStart: `${(progress * 100).toFixed(2)}%` }} />
      </div>
      <ol className="tl-track">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} className={active === c.id ? 'is-active' : undefined} aria-current={active === c.id ? 'true' : undefined}>
              <span className="tl-no">{pad(i + 1)}</span>
              <span className="tl-label">{c.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

type HeaderProps = { progress: number; active: string | null; isScrolled: boolean }

export function Header({ progress, active, isScrolled }: HeaderProps) {
  const [isMenuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.documentElement.classList.add('menu-open')
    addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      removeEventListener('keydown', onKey)
    }
  }, [isMenuOpen])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap header-row">
        <Logo />
        <nav className="main-links" aria-label="القائمة الرئيسية">
          {CHAPTERS.map((c, i) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className={active === c.id ? 'is-active' : undefined}
              aria-current={active === c.id ? 'true' : undefined}
            >
              <span className="tl-no">{pad(i + 1)}</span>
              {c.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn btn-primary header-cta" href={waLink(START_MSG)} target="_blank" rel="noopener noreferrer">
            ابدأ مشروعك
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {/* Slim scrub bar: the hero timeline collapses into the header's bottom edge. */}
      <div className="header-ruler" aria-hidden="true">
        <span className="hr-fill" style={{ width: `${(progress * 100).toFixed(2)}%` }} />
        <span className="tl-playhead" style={{ insetInlineStart: `${(progress * 100).toFixed(2)}%` }} />
      </div>

      <div id="mobile-menu" className={`mobile-menu${isMenuOpen ? ' is-open' : ''}`} hidden={!isMenuOpen}>
        <ol>
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} onClick={() => setMenuOpen(false)}>
                <span className="tl-no">{pad(i + 1)}</span>
                {c.label}
              </a>
            </li>
          ))}
        </ol>
        <a className="btn btn-wa" href={waLink(START_MSG)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> تواصل على واتساب
        </a>
        <a className="mm-mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </div>
    </header>
  )
}

export function StickyBar({ isVisible }: { isVisible: boolean }) {
  return (
    <div className={`sticky-bar${isVisible ? ' is-visible' : ''}`} aria-hidden={!isVisible}>
      <a className="btn btn-primary" href={waLink(START_MSG)} target="_blank" rel="noopener noreferrer" tabIndex={isVisible ? 0 : -1}>
        <WhatsAppIcon /> ابدأ مشروعك
      </a>
      <a className="btn btn-ghost" href="#work" tabIndex={isVisible ? 0 : -1}>الأعمال</a>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-row">
          <ul className="footer-links">
            {CONTACT.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
          <a className="footer-mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <p className="footer-copy">HEEM — MOHAMED IBRAHIM © 2026</p>
        </div>
      </div>
    </footer>
  )
}

type SectionHeadProps = {
  id: string
  label: string
  code?: string
  title: ReactNode
  sub?: ReactNode
  side?: ReactNode
}

/** Shared section heading: eyebrow (label + chapter code), title, optional line, optional side action. */
export function SectionHead({ id, label, code, title, sub, side }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="sh-main">
        <p className="chapter">{label}{code && <b>{code}</b>}</p>
        <h2 id={id}>{title}</h2>
        {sub && <p className="sh-sub">{sub}</p>}
      </div>
      {side && <div className="sh-side">{side}</div>}
    </div>
  )
}
