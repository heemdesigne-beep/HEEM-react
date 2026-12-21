import { useEffect, useRef, useState } from 'react'
import { ALL_MONTAGE, CATEGORY_LABEL } from '../data'
import type { Category, Video } from '../data'
import { WORKS } from '../works'
import { useAutoScroll } from '../hooks'
import { SectionHead } from './Chrome'
import { useViewer } from './Media'
import { ArrowIcon, CloseIcon, PlayIcon } from './icons'

type Filter = 'all' | Category
type Slide = {
  id: string
  title: string
  summary: string
  category: Category
  tag: string
  image: string
  images?: string[]
  document?: string
  video?: Video
  videoIndex?: number
  isFeatured?: boolean
}

const FILTERS: Filter[] = ['all', 'identity', 'print', 'social', 'video']
const filterLabel = (f: Filter) => (f === 'all' ? 'الكل' : CATEGORY_LABEL[f])
const pad = (n: number) => String(n).padStart(2, '0')

const order: Record<string, number> = { identity: 0, social: 1, print: 2 }
const SLIDES: Slide[] = [
  ...[...WORKS]
    .sort((a, b) => (a.id === 'petra' ? -1 : b.id === 'petra' ? 1 : order[a.category] - order[b.category]))
    .map((w): Slide => ({
      id: w.id,
      title: w.title,
      summary: w.summary,
      category: w.category,
      tag: w.tag,
      image: w.cover,
      images: w.images,
      document: w.document,
      isFeatured: w.id === 'petra',
    })),
  ...ALL_MONTAGE.map((r, i): Slide => ({
    id: `video-${i}`,
    title: r.title,
    summary: 'مونتاج وموشن جرافيك',
    category: 'video',
    tag: 'مونتاج',
    image: r.cover,
    video: r.video,
    videoIndex: i,
  })),
]

const openSlide = (open: ReturnType<typeof useViewer>['open'], slide: Slide) =>
  slide.video
    ? open({ kind: 'video', video: slide.video, title: slide.title, playlist: ALL_MONTAGE, index: slide.videoIndex })
    : open({ kind: 'image', src: slide.images?.[0] ?? slide.image, title: slide.title, images: slide.images, index: 0 })

function WorkSlide({ slide, index, isActive }: { slide: Slide; index: number; isActive: boolean }) {
  const { open } = useViewer()
  const handleOpen = () => openSlide(open, slide)
  const actionLabel = slide.video ? 'شغّل الفيديو' : 'عرض المشروع'

  return (
    <li className={`slide${isActive ? ' is-active' : ''}`}>
      <article className="slide-card">
        <img src={slide.image} alt="" width={1400} height={960} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" draggable={false} />
        <span className="slide-shade" aria-hidden="true" />
        <div className="slide-top">
          <span className="case-tag">{slide.tag}</span>
          <span className="slide-no">CASE {pad(index + 1)}</span>
        </div>
        <button type="button" className="slide-hit" onClick={handleOpen} aria-label={`${slide.title} — ${actionLabel}`} />
        <div className="slide-body">
          <h3>{slide.title}</h3>
          <p>{slide.summary}</p>
          <div className="slide-actions">
            <button type="button" className="btn btn-light" onClick={handleOpen} tabIndex={-1} aria-hidden="true">
              {slide.video && <PlayIcon />} {actionLabel}
            </button>
            {slide.document && <a className="btn btn-glass" href={slide.document} target="_blank" rel="noopener noreferrer">دليل الهوية PDF <ArrowIcon /></a>}
            {slide.isFeatured && (
              <a className="btn btn-glass" href="#before-after">الشعار قبل وبعد <ArrowIcon /></a>
            )}
          </div>
        </div>
      </article>
    </li>
  )
}

/* ===== Every project in one gallery (stays on the site) ===== */
function AllWorks({ dlgRef }: { dlgRef: React.RefObject<HTMLDialogElement | null> }) {
  const { open } = useViewer()
  const [f, setF] = useState<Filter>('all')
  const list = f === 'all' ? SLIDES : SLIDES.filter((s) => s.category === f)
  return (
    <dialog ref={dlgRef} className="montage-all" aria-label="كل الأعمال" onClick={(e) => e.target === e.currentTarget && dlgRef.current?.close()}>
      <div className="montage-all-body">
        <div className="viewer-bar">
          <p>كل الأعمال <span className="viewer-count">· {list.length} مشروع</span></p>
          <button type="button" className="icon-btn" onClick={() => dlgRef.current?.close()} aria-label="إغلاق"><CloseIcon /></button>
        </div>
        <div className="all-tabs" role="tablist">
          {FILTERS.map((x) => (
            <button key={x} type="button" role="tab" aria-selected={f === x} className={f === x ? 'is-on' : undefined} onClick={() => setF(x)}>{filterLabel(x)}</button>
          ))}
        </div>
        <ul className="montage-grid works-grid">
          {list.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => openSlide(open, s)}>
                <span className="media montage-thumb work-thumb">
                  <img src={s.image} alt="" loading="lazy" decoding="async" />
                  {s.video && <span className="reel-play" aria-hidden="true"><PlayIcon /></span>}
                </span>
                <span className="montage-title">{s.title}</span>
              </button>
              {s.document && <a href={s.document} target="_blank" rel="noopener noreferrer">دليل الهوية PDF</a>}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

export function Work() {
  const allRef = useRef<HTMLDialogElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const track = useAutoScroll<HTMLUListElement>(4200)
  const visible = filter === 'all' ? SLIDES : SLIDES.filter((p) => p.category === filter)
  const current = Math.min(track.active, visible.length - 1)

  // A new filter starts the strip from its first project.
  useEffect(() => {
    track.ref.current?.scrollTo({ left: 0, behavior: 'instant' })
  }, [filter, track.ref])

  return (
    <section id="work" className="section fit work" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead
          id="work-h"
          label="أعمال مختارة"
          code="CH.02"
          title={<>الفكرة، التنفيذ، <em>والنتيجة</em></>}
          side={
            <div className="segmented" role="tablist" aria-label="تصفية الأعمال">
              {FILTERS.map((f) => (
                <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>
                  {filterLabel(f)}
                </button>
              ))}
            </div>
          }
        />

        <ul ref={track.ref} className="work-track" aria-label={`الأعمال — ${visible.length} مشروع`}>
          {visible.map((p, i) => <WorkSlide key={p.id} slide={p} index={i} isActive={i === current} />)}
        </ul>

        <div className="work-bar">
          <span className="work-count" aria-live="polite">
            {pad(current + 1)} <span>/ {pad(visible.length)}</span>
          </span>
          <ol className="work-scrub" aria-label="انتقل إلى مشروع">
            {visible.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={i === current ? 'is-on' : undefined}
                  onClick={() => track.goTo(i)}
                  aria-label={p.title}
                  aria-current={i === current ? 'true' : undefined}
                />
              </li>
            ))}
          </ol>
          <div className="scroll-btns">
            <button type="button" className="icon-btn" onClick={() => track.goTo(current - 1)} aria-label="المشروع السابق">
              <ArrowIcon className="flip" />
            </button>
            <button type="button" className="icon-btn" onClick={() => track.goTo(current + 1)} aria-label="المشروع التالي">
              <ArrowIcon />
            </button>
          </div>
          <button type="button" className="btn btn-ghost work-all" onClick={() => allRef.current?.showModal()}>
            كل الأعمال — {SLIDES.length} مشروع <ArrowIcon />
          </button>
        </div>
      </div>
      <AllWorks dlgRef={allRef} />
    </section>
  )
}
