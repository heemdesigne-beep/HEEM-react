import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { ALL_MONTAGE, FILMS, REELS, SHOWREEL, embedUrl } from '../data'
import type { Reel, Video } from '../data'
import { useAutoScroll, useInView, useReducedMotion } from '../hooks'
import { SectionHead } from './Chrome'
import { ArrowIcon, CloseIcon, PlayIcon, SwapIcon } from './icons'

const ChevronIcon = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d={dir === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* ===== Viewer: one dialog for videos and enlarged images ===== */
type ViewerItem = { kind: 'video'; video: Video; title: string; playlist?: Reel[]; index?: number } | { kind: 'image'; src: string; title: string; images?: string[]; index?: number }
type ViewerApi = { open: (item: ViewerItem) => void }
const ViewerContext = createContext<ViewerApi>({ open: () => undefined })
export const useViewer = () => useContext(ViewerContext)

export function ViewerProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [item, setItem] = useState<ViewerItem | null>(null)

  const open = useCallback((next: ViewerItem) => {
    setItem(next)
    requestAnimationFrame(() => ref.current?.showModal())
  }, [])
  const close = () => ref.current?.close()
  const list = item?.kind === 'video' ? item.playlist : undefined
  const imgs = item?.kind === 'image' ? item.images : undefined
  const idx = item?.kind === 'video' ? item.index ?? 0 : item?.kind === 'image' ? item.index ?? 0 : 0
  const count = list?.length ?? imgs?.length ?? 0
  // Reels are tall: open them in a portrait frame, not a wide one.
  const vertical = item?.kind === 'video' && !!list && REELS.some((r) => r.video.id === item.video.id)
  const go = (delta: number) => {
    if (!item || count < 2) return
    const n = (idx + delta + count) % count
    if (item.kind === 'video' && list) setItem({ kind: 'video', video: list[n].video, title: list[n].title, playlist: list, index: n })
    else if (item.kind === 'image' && imgs) setItem({ kind: 'image', src: imgs[n], title: item.title, images: imgs, index: n })
  }
  return (
    <ViewerContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={ref}
        className={`viewer viewer-${item?.kind ?? 'video'}${vertical ? ' is-vertical' : ''}`}
        aria-label={item?.title}
        onClose={() => setItem(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          // RTL page: the physical left arrow is "next".
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(1) }
          else if (e.key === 'ArrowRight') { e.preventDefault(); go(-1) }
        }}
      >
        {item && (
          <div className="viewer-body">
            <div className="viewer-bar">
              <p>{item.title}{count > 1 ? <span className="viewer-count" dir="ltr"> · {idx + 1} / {count}</span> : null}</p>
              <button type="button" className="icon-btn" onClick={close} aria-label="إغلاق">
                <CloseIcon />
              </button>
            </div>
            {item.kind === 'video' ? (
              <div className={`viewer-frame${item.video.kind === 'drive' ? ' is-drive' : ''}`}>
                <iframe
                  key={item.title}
                  src={embedUrl(item.video)}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <img className="viewer-img" src={item.src} alt={item.title} />
            )}
            {count > 1 && (
              <div className="viewer-navbar">
                <button type="button" className="nav-btn" onClick={() => go(-1)}><ChevronIcon dir="r" /> السابق</button>
                <span className="nav-pos" dir="ltr">{idx + 1} / {count}</span>
                <button type="button" className="nav-btn" onClick={() => go(1)}>التالي <ChevronIcon dir="l" /></button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </ViewerContext.Provider>
  )
}

/* ===== Showreel ===== */
export function Showreel() {
  const { open } = useViewer()
  return (
    <section id="showreel" className="section fit showreel" aria-labelledby="showreel-h">
      <div className="wrap">
        <SectionHead
          id="showreel-h"
          label="الشوريل"
          code="CH.01"
          title={<>هيم — <em>أصنع الاختلاف</em></>}
          sub="فيلم قصير يلخّص الفكرة التي يقوم عليها كل عمل: وسط كل التشابه، علامة تُرى."
          side={<p className="sh-meta">SHOWREEL 2026 · HD</p>}
        />
        <button
          type="button"
          className="player"
          onClick={() => open({ kind: 'video', video: SHOWREEL, title: 'هيم — أصنع الاختلاف' })}
          aria-label="تشغيل الشوريل"
        >
          <img src="/img/projects_heem-create-the-difference_cover.webp" alt="" width={1600} height={900} loading="lazy" decoding="async" />
          <span className="vf-corners" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="player-play" aria-hidden="true"><PlayIcon /></span>
          <span className="player-meta" aria-hidden="true">
            <span className="rec-dot" /> REC <span className="tc">00:00:00:00</span>
            <span className="player-scrub"><i /></span>
            <span>HD</span>
          </span>
        </button>
      </div>
    </section>
  )
}

/* ===== Before / After ===== */
export function BeforeAfter() {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  const [pos, setPos] = useState(50)
  const [hinted, setHinted] = useState(false)
  const dragging = useRef(false)

  // One-time nudge so visitors understand the handle moves.
  useEffect(() => {
    if (!inView || hinted || reduced) return
    setHinted(true)
    const steps: [number, number][] = [[350, 40], [900, 60], [1450, 50]]
    const ids = steps.map(([t, v]) => window.setTimeout(() => setPos(v), t))
    return () => ids.forEach(clearTimeout)
  }, [inView, hinted, reduced])

  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    // RTL: "after" sits on the right; the percent is measured from the left edge.
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step))
    else if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step))
    else if (e.key === 'Home') setPos(0)
    else if (e.key === 'End') setPos(100)
    else return
    e.preventDefault()
  }

  return (
    <section id="before-after" className="section fit before-after" aria-labelledby="ba-h">
      <div className="wrap">
        <SectionHead
          id="ba-h"
          label="قبل / بعد"
          code="PETRA"
          title={<>اسحب <em>لترى الفرق</em></>}
          sub="من شعار عام إلى رمز يحكي التخصص. هل تحتاج علامتك إلى تطوير مماثل؟"
        />
        <div
          ref={ref}
          className={`compare${dragging.current ? ' is-dragging' : ''}`}
          style={{ ['--pos' as string]: `${pos}%` }}
          role="slider"
          tabIndex={0}
          aria-label="مقارنة الشعار قبل وبعد"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(100 - pos)}% بعد`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            fromPointer(e)
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <img src="/img/projects_petra-compare_before.webp" alt="شعار PETRA قبل التطوير" width={1600} height={900} loading="lazy" draggable={false} />
          <div className="compare-after" aria-hidden="true">
            <img src="/img/projects_petra-compare_after.webp" alt="" width={1600} height={900} loading="lazy" draggable={false} />
          </div>
          <span className="compare-tag tag-before">قبل</span>
          <span className="compare-tag tag-after">بعد</span>
          <span className="compare-handle" aria-hidden="true"><SwapIcon /></span>
        </div>
      </div>
    </section>
  )
}

/* ===== Montage & reels: two rows that advance on their own ===== */
function ReelCard({ reel, index, list = REELS }: { reel: Reel; index: number; list?: Reel[] }) {
  const { open } = useViewer()
  return (
    <li className="reel">
      <button type="button" onClick={() => open({ kind: 'video', video: reel.video, title: reel.title, playlist: list, index })}>
        <span className="media reel-media">
          <img src={reel.cover} alt="" loading={index < 6 ? 'eager' : 'lazy'} decoding="async" width={360} height={640} onError={(e) => e.currentTarget.parentElement?.classList.add('cover-failed')} />
          <span className="reel-badge" aria-hidden="true"><span className="rec-dot" /> R.{String(index + 1).padStart(2, '0')}</span>
          <span className="reel-play" aria-hidden="true"><PlayIcon /></span>
          <span className="reel-title">{reel.title}</span>
        </span>
      </button>
    </li>
  )
}

function FilmCard({ reel, index, list = FILMS }: { reel: Reel; index: number; list?: Reel[] }) {
  const { open } = useViewer()
  return (
    <li className="film">
      <button type="button" onClick={() => open({ kind: 'video', video: reel.video, title: reel.title, playlist: list, index })}>
        <span className="media film-thumb">
          <img src={reel.cover} alt="" loading="lazy" decoding="async" width={320} height={180} onError={(e) => e.currentTarget.parentElement?.classList.add('cover-failed')} />
          <span className="film-play" aria-hidden="true"><PlayIcon /></span>
        </span>
        <span className="film-title">{reel.title}</span>
      </button>
    </li>
  )
}

/* ===== All montage works: one gallery, never leaves the site ===== */
function MontageGallery({ dlgRef }: { dlgRef: React.RefObject<HTMLDialogElement | null> }) {
  const { open } = useViewer()
  return (
    <dialog ref={dlgRef} className="montage-all" aria-label="كل أعمال المونتاج" onClick={(e) => e.target === e.currentTarget && dlgRef.current?.close()}>
      <div className="montage-all-body">
        <div className="viewer-bar">
          <p>كل أعمال المونتاج <span className="viewer-count">· {ALL_MONTAGE.length} فيديو</span></p>
          <button type="button" className="icon-btn" onClick={() => dlgRef.current?.close()} aria-label="إغلاق"><CloseIcon /></button>
        </div>
        <ul className="montage-grid">
          {ALL_MONTAGE.map((r, i) => (
            <li key={r.title}>
              <button type="button" onClick={() => open({ kind: 'video', video: r.video, title: r.title, playlist: ALL_MONTAGE, index: i })}>
                <span className="media montage-thumb">
                  <img src={r.cover} alt="" loading="lazy" decoding="async" />
                  <span className="reel-play" aria-hidden="true"><PlayIcon /></span>
                </span>
                <span className="montage-title">{r.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

export function Reels() {
  const galleryRef = useRef<HTMLDialogElement>(null)
  const shorts = useAutoScroll<HTMLUListElement>(3200)
  const films = useAutoScroll<HTMLUListElement>(4600)
  const isAuto = shorts.isAuto || films.isAuto
  const toggleAll = () => {
    shorts.toggle()
    films.toggle()
  }

  return (
    <section id="reels" className="section fit reels" aria-labelledby="reels-h">
      <div className="wrap">
        <SectionHead
          id="reels-h"
          label="مونتاج وريلز"
          code="CH.03"
          title={<>ريلز <em>تستوقف المتصفّح</em></>}
          sub="إعلانات منتجات، عيادات، عقارات وموشن جرافيك — بإيقاع مصمَّم للشاشة الرأسية. اضغط على أي فيديو لتشغيله هنا."
          side={
            <div className="reels-actions">
              <button type="button" className="chip" onClick={toggleAll} aria-pressed={!isAuto}>
                {isAuto ? 'إيقاف التمرير التلقائي' : 'تشغيل التمرير التلقائي'}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => galleryRef.current?.showModal()}>
                كل أعمال المونتاج <ArrowIcon />
              </button>
            </div>
          }
        />
        <ul ref={shorts.ref} className="reel-row shorts" aria-label={`ريلز — ${REELS.length} فيديو`}>
          {REELS.map((r, i) => <ReelCard key={r.title} reel={r} index={i} />)}
        </ul>
        <ul ref={films.ref} className="reel-row films" aria-label={`أفلام — ${FILMS.length} فيديو`}>
          {FILMS.map((r, i) => <FilmCard key={r.title} reel={r} index={i} />)}
        </ul>
      </div>
      <MontageGallery dlgRef={galleryRef} />
    </section>
  )
}
