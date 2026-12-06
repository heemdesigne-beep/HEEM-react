import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { SectionHead } from './Chrome'
import { COURSES } from '../data'
import type { Course } from '../data'
import { waLink } from '../data'


/* ===== Courses: three posters, a lecture list each, booking by form → ready-made WhatsApp message ===== */
export function Courses() {
  const dlgRef = useRef<HTMLDialogElement>(null)
  const [course, setCourse] = useState<Course>(COURSES[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [level, setLevel] = useState('')
  const [goal, setGoal] = useState('')
  const [when, setWhen] = useState('')
  const [error, setError] = useState('')

  const book = (c: Course) => {
    setCourse(c)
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
                <button type="button" className="btn btn-primary" onClick={() => book(c)}>احجز مكانك</button>
              </div>
            </li>
          ))}
        </ul>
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
