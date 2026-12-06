import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { SectionHead } from './Chrome'
import { BUNDLE, COURSES } from '../data'
import { waLink } from '../data'


/* ===== Courses: three posters, a lecture list each, booking by form → ready-made WhatsApp message ===== */
type Booking = { title: string; series: string; price: number; bundle?: boolean }
const money = (n: number) => `${n.toLocaleString('en-US')} جنيه`

export function Courses() {
  const dlgRef = useRef<HTMLDialogElement>(null)
  const [course, setCourse] = useState<Booking>({ title: COURSES[0].title, series: COURSES[0].series, price: COURSES[0].price })
  const [group, setGroup] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [level, setLevel] = useState('')
  const [goal, setGoal] = useState('')
  const [when, setWhen] = useState('')
  const [error, setError] = useState('')

  const book = (c: Booking, asGroup = false) => {
    setCourse(c)
    setGroup(asGroup)
    setError('')
    dlgRef.current?.showModal()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (name.trim().length < 2) return setError('اكتب اسمك')
    if (digits.length < 8) return setError('اكتب رقم واتساب صحيح')
    if (!level) return setError('اختر مستواك')
    if (goal.trim().length < 3) return setError('اكتب هدفك من الكورس')
    const text = [
      'مرحبًا محمد، أريد حجز مكان في كورس:',
      `«${course.title}» (${course.series})`,
      group && course.bundle ? `نوع الحجز: عرض 3 أصحاب (${money(BUNDLE.group.price)} لـ 3 باقات)` : `السعر: ${money(course.price)}`,
      `الاسم: ${name.trim()}`,
      `رقم الواتساب: ${phone.trim()}`,
      `المستوى: ${level}`,
      `الهدف من الكورس: ${goal.trim()}`,
      when.trim() ? `الميعاد المناسب: ${when.trim()}` : '',
    ].filter(Boolean).join('\n')
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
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
        <ul className="course-grid">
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
                <p className="course-price"><b>{money(c.price)}</b> <s>{money(c.oldPrice)}</s></p>
                <button type="button" className="btn btn-primary" onClick={() => book({ title: c.title, series: c.series, price: c.price })}>احجز مكانك</button>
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
              <p className="course-price big"><b>{money(BUNDLE.price)}</b> <s>{money(BUNDLE.oldPrice)}</s></p>
              <button type="button" className="btn btn-primary" onClick={() => book({ title: 'الباقة الشاملة (3 كورسات)', series: '24 محاضرة', price: BUNDLE.price, bundle: true })}>احجز الباقة الشاملة</button>
            </div>
            <div className="bundle-box is-group">
              <p className="bundle-badge">عرض 3 أصحاب</p>
              <p className="bundle-label">اشتركوا 3 مع بعض: 3 باقات شاملة</p>
              <p className="course-price big"><b>{money(BUNDLE.group.price)}</b> <s>{money(BUNDLE.group.oldPrice)}</s></p>
              <p className="bundle-save">توفّروا {money(BUNDLE.group.save)}</p>
              <button type="button" className="btn btn-ink" onClick={() => book({ title: 'الباقة الشاملة (3 كورسات)', series: '24 محاضرة', price: BUNDLE.price, bundle: true }, true)}>احجز عرض 3 أصحاب</button>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={dlgRef} className="booking" aria-label="حجز كورس" onClick={(e) => e.target === e.currentTarget && dlgRef.current?.close()}>
        <form onSubmit={submit} noValidate>
          <h3>حجز: {course.title}</h3>
          <label>الاسم
            <input value={name} onChange={(e) => { setName(e.target.value); setError('') }} autoComplete="name" placeholder="اسمك الكامل" />
          </label>
          <label>رقم الواتساب
            <input value={phone} onChange={(e) => { setPhone(e.target.value); setError('') }} inputMode="tel" autoComplete="tel" dir="ltr" placeholder="01XXXXXXXXX" />
          </label>
          <label>مستواك الحالي في مجال الكورس
            <select value={level} onChange={(e) => { setLevel(e.target.value); setError('') }}>
              <option value="">اختر مستواك</option>
              <option value="مبتدئ: لم أبدأ بعد">مبتدئ: لم أبدأ بعد</option>
              <option value="أساسيات: تعلّمت بعض الأشياء">أساسيات: تعلّمت بعض الأشياء</option>
              <option value="متوسط: أشتغل أحيانًا">متوسط: أشتغل أحيانًا</option>
              <option value="محترف: أريد التطوير">محترف: أريد التطوير</option>
            </select>
          </label>
          <label>هدفك من الكورس
            <textarea value={goal} onChange={(e) => { setGoal(e.target.value); setError('') }} rows={3} placeholder="مثال: أبدأ شغل فري لانس، أو أطوّر مشروعي" />
          </label>
          <label>الميعاد المناسب لك (اختياري)
            <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="مثال: بعد العصر، أو أقرب دفعة" />
          </label>
          {course.bundle && (
            <label className="booking-check">
              <input type="checkbox" checked={group} onChange={(e) => setGroup(e.target.checked)} />
              <span>هنشترك 3 أصحاب مع بعض (عرض {money(BUNDLE.group.price)} لـ 3 باقات)</span>
            </label>
          )}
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
