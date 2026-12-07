import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { SectionHead } from './Chrome'
import { BUNDLE, COURSES, OFFER_END } from '../data'
import { waLink } from '../data'


/* ===== Courses: three posters, a lecture list each, booking by form → ready-made WhatsApp message ===== */
type Booking = { title: string; series: string; price: number; bundle?: boolean }
type Person = { name: string; level: string; goal: string }
const emptyPerson = (): Person => ({ name: '', level: '', goal: '' })
const LEVELS = ['مبتدئ: لم أبدأ بعد', 'أساسيات: تعلّمت بعض الأشياء', 'متوسط: أشتغل أحيانًا', 'محترف: أريد التطوير']
const money = (n: number) => `${n.toLocaleString('en-US')} جنيه`

function useOfferLeft() {
  const [left, setLeft] = useState(() => OFFER_END - Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setLeft(OFFER_END - Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  return left
}

const pct = (price: number, old: number) => Math.round((1 - price / old) * 100)

function Countdown({ left }: { left: number }) {
  const t = Math.max(0, Math.floor(left / 1000))
  const parts: [number, string][] = [[Math.floor(t / 86400), 'يوم'], [Math.floor((t % 86400) / 3600), 'ساعة'], [Math.floor((t % 3600) / 60), 'دقيقة'], [t % 60, 'ثانية']]
  const single = pct(COURSES[0].price, COURSES[0].oldPrice)
  const bundle = pct(BUNDLE.price, BUNDLE.oldPrice)
  const group = pct(BUNDLE.group.price, BUNDLE.group.oldPrice)
  return (
    <div className="offer-bar" role="timer" aria-label="الوقت المتبقي على انتهاء العرض">
      <div className="offer-big">
        <span className="offer-kicker">خصم يصل إلى</span>
        <b dir="ltr">{group}<small>%</small></b>
      </div>
      <div className="offer-mid">
        <ul className="offer-chips">
          <li><b dir="ltr">{single}%</b> كورس منفرد</li>
          <li><b dir="ltr">{bundle}%</b> الباقة الشاملة</li>
          <li><b dir="ltr">{group}%</b> عرض 3 أصحاب</li>
        </ul>
        <p className="offer-note">العرض لفترة محدودة، وبعده ترجع الأسعار لقيمتها الأصلية.</p>
      </div>
      <div className="offer-time">
        <p>ينتهي بعد</p>
        <ul dir="ltr">
          {parts.map(([n, label]) => <li key={label}><b>{String(n).padStart(2, '0')}</b><span>{label}</span></li>)}
        </ul>
        <a className="btn btn-ink" href="#course-grid" onClick={(e) => { e.preventDefault(); document.getElementById('course-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>شوف الأسعار</a>
      </div>
    </div>
  )
}

export function Courses() {
  const left = useOfferLeft()
  const live = left > 0
  const cp = (c: { price: number; oldPrice: number }) => (live ? c.price : c.oldPrice)
  const bundlePrice = live ? BUNDLE.price : BUNDLE.oldPrice
  const dlgRef = useRef<HTMLDialogElement>(null)
  const [course, setCourse] = useState<Booking>({ title: COURSES[0].title, series: COURSES[0].series, price: COURSES[0].price })
  const [group, setGroup] = useState(false)
  const [people, setPeople] = useState<Person[]>(() => [emptyPerson(), emptyPerson(), emptyPerson()])
  const [phone, setPhone] = useState('')
  const [when, setWhen] = useState('')
  const [error, setError] = useState('')

  const book = (c: Booking, asGroup = false) => {
    setCourse(c)
    setGroup(asGroup)
    setError('')
    dlgRef.current?.showModal()
  }

  const isGroup = live && group && !!course.bundle
  const crew = people.slice(0, isGroup ? 3 : 1)
  const setPerson = (i: number, patch: Partial<Person>) => {
    setPeople((prev) => prev.map((p, k) => (k === i ? { ...p, ...patch } : p)))
    setError('')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    for (let i = 0; i < crew.length; i++) {
      const who = isGroup ? `المشترك ${i + 1}` : ''
      if (crew[i].name.trim().length < 2) return setError(isGroup ? `اكتب اسم ${who}` : 'اكتب اسمك')
      if (!crew[i].level) return setError(isGroup ? `اختر مستوى ${who}` : 'اختر مستواك')
      if (crew[i].goal.trim().length < 3) return setError(isGroup ? `اكتب هدف ${who} من الكورس` : 'اكتب هدفك من الكورس')
    }
    if (phone.replace(/\D/g, '').length < 8) return setError('اكتب رقم واتساب صحيح')
    const lines = [
      'مرحبًا محمد، أريد حجز مكان في كورس:',
      `«${course.title}» (${course.series})`,
      isGroup && live ? `نوع الحجز: عرض 3 أصحاب (${money(BUNDLE.group.price)} لـ 3 باقات)` : `السعر: ${money(course.bundle ? bundlePrice : cp({ price: course.price, oldPrice: COURSES.find((x) => x.title === course.title)?.oldPrice ?? course.price }))}`,
      ...crew.flatMap((p, i) => [
        isGroup ? `\nالمشترك ${i + 1}: ${p.name.trim()}` : `الاسم: ${p.name.trim()}`,
        `المستوى: ${p.level}`,
        `الهدف من الكورس: ${p.goal.trim()}`,
      ]),
      `\nرقم الواتساب للتواصل: ${phone.trim()}`,
      when.trim() ? `الميعاد المناسب: ${when.trim()}` : '',
    ]
    window.open(waLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer')
    dlgRef.current?.close()
  }

  return (
    <section id="courses" className="section fit courses" aria-labelledby="courses-h">
      <div className="wrap">
        <SectionHead
          id="courses-h"
          label="الكورسات"
          code="CH.06"
          title={<>سلسلة «الطريق»، <em>من الصفر</em></>}
          sub="ثلاثة كورسات أونلاين تفاعلية، ثماني محاضرات في كل كورس. اختر طريقك واحجز مكانك مباشرة."
        />
        {live && <Countdown left={left} />}
        <ul id="course-grid" className="course-grid">
          {COURSES.map((c) => (
            <li key={c.id} className="course">
              <div className="media course-cover">
                <img src={c.cover} alt={`بوستر كورس ${c.title}`} loading="lazy" decoding="async" width={900} height={1125} />
              </div>
              <div className="course-body">
                <p className="course-series">{c.series}</p>
                <h3>{c.title}</h3>
                <p className="course-line">{c.line}</p>
                <ul className="course-tags">
                  <li>8 محاضرات</li>
                  <li>أونلاين تفاعلي</li>
                  {c.tools.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <details className="course-lectures">
                  <summary>محاور المحاضرات</summary>
                  <ol>{c.lectures.map((l) => <li key={l}>{l}</li>)}</ol>
                </details>
                <p className="course-price"><b>{money(cp(c))}</b>{live && <s>{money(c.oldPrice)}</s>}</p>
                <button type="button" className="btn btn-primary" onClick={() => book({ title: c.title, series: c.series, price: cp(c) })}>احجز مكانك</button>
              </div>
            </li>
          ))}
        </ul>

        <div className="bundle">
          <div className="bundle-main">
            <p className="course-series">وفّر أكتر</p>
            <h3>{BUNDLE.title}</h3>
            <p className="course-line">{BUNDLE.line}</p>
            <ul className="bundle-items">
              {BUNDLE.items.map((it) => <li key={it.title}><b>{it.title}</b><span>{it.line}</span></li>)}
            </ul>
            <ul className="course-tags">{BUNDLE.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="bundle-buy">
            <div className="bundle-box">
              <p className="bundle-label">باقة لشخص واحد</p>
              <p className="course-price big"><b>{money(bundlePrice)}</b>{live && <s>{money(BUNDLE.oldPrice)}</s>}</p>
              <button type="button" className="btn btn-primary" onClick={() => book({ title: 'الباقة الشاملة (3 كورسات)', series: '24 محاضرة', price: bundlePrice, bundle: true })}>احجز الباقة الشاملة</button>
            </div>
            {live && <div className="bundle-box is-group">
              <p className="bundle-badge">عرض 3 أصحاب</p>
              <p className="bundle-label">اشتركوا 3 مع بعض: 3 باقات شاملة</p>
              <p className="course-price big"><b>{money(BUNDLE.group.price)}</b> <s>{money(BUNDLE.group.oldPrice)}</s></p>
              <p className="bundle-save">توفّروا {money(BUNDLE.group.save)}</p>
              <button type="button" className="btn btn-ink" onClick={() => book({ title: 'الباقة الشاملة (3 كورسات)', series: '24 محاضرة', price: bundlePrice, bundle: true }, true)}>احجز عرض 3 أصحاب</button>
            </div>}
          </div>
        </div>
      </div>

      <dialog ref={dlgRef} className="booking" aria-label="حجز كورس" onClick={(e) => e.target === e.currentTarget && dlgRef.current?.close()}>
        <form onSubmit={submit} noValidate>
          <h3>حجز: {course.title}</h3>
          {live && course.bundle && (
            <label className="booking-check">
              <input type="checkbox" checked={group} onChange={(e) => { setGroup(e.target.checked); setError('') }} />
              <span>هنشترك 3 أصحاب مع بعض (عرض {money(BUNDLE.group.price)} لـ 3 باقات)</span>
            </label>
          )}
          {crew.map((p, i) => (
            <fieldset key={i} className="booking-person">
              {isGroup && <legend>المشترك {i + 1}{i === 0 ? ' (صاحب الحجز)' : ''}</legend>}
              <label>{isGroup ? 'الاسم' : 'الاسم'}
                <input value={p.name} onChange={(e) => setPerson(i, { name: e.target.value })} autoComplete={i === 0 ? 'name' : 'off'} placeholder="الاسم الكامل" />
              </label>
              <label>المستوى الحالي في مجال الكورس
                <select value={p.level} onChange={(e) => setPerson(i, { level: e.target.value })}>
                  <option value="">اختر المستوى</option>
                  {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </label>
              <label>الهدف من الكورس
                <textarea value={p.goal} onChange={(e) => setPerson(i, { goal: e.target.value })} rows={2} placeholder="مثال: أبدأ شغل فري لانس، أو أطوّر مشروعي" />
              </label>
            </fieldset>
          ))}
          <label>{isGroup ? 'رقم الواتساب للتواصل (صاحب الحجز)' : 'رقم الواتساب'}
            <input value={phone} onChange={(e) => { setPhone(e.target.value); setError('') }} inputMode="tel" autoComplete="tel" dir="ltr" placeholder="01XXXXXXXXX" />
          </label>
          <label>الميعاد المناسب لك (اختياري)
            <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="مثال: بعد العصر، أو أقرب دفعة" />
          </label>
          {error && <p className="booking-error" role="alert">{error}</p>}
          <div className="booking-actions">
            <button type="submit" className="btn btn-wa">أكّد الحجز على واتساب</button>
            <button type="button" className="btn btn-ghost" onClick={() => dlgRef.current?.close()}>إلغاء</button>
          </div>
          <p className="booking-note">هتفتح محادثة واتساب معايا والرسالة جاهزة، وأرد عليك بالتفاصيل والسعر.</p>
        </form>
      </dialog>
    </section>
  )
}
