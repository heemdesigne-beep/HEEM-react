import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { BRIEF_SERVICES, BRIEF_TIMING, CONTACT, FAQ, FEEDBACK, PARTNERS, PARTNER_INK, PARTNER_SIZE, PROCESS, SERVICES, STATS, TOOLS, waLink } from '../data'
import { useReducedMotion } from '../hooks'
import { SectionHead } from './Chrome'
import { useViewer } from './Media'
import { ArrowIcon, ArrowUpLeftIcon, CheckIcon, CopyIcon, PlusIcon, WhatsAppIcon } from './icons'

const pad = (n: number) => String(n).padStart(2, '0')

/* ===== About: copy on the right, portrait on the left ===== */
export function About() {
  return (
    <section id="about" className="section fit about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="chapter">عنّي<b>CH.04</b></p>
          <h2 id="about-h">لكل قرار بصري غاية؛ <em>من صياغة الفكرة إلى إيقاع المونتاج.</em></h2>
          <p>
            أنا محمد إبراهيم، المعروف بـ«هيم»، مصمم جرافيك ومونتير، أمتلك خبرة تمتد لأكثر من ١٠ سنوات في التصميم التنفيذي.
            أبدأ كل مشروع بفهم رسالتك وجمهورك وما يميزك، ثم أترجم هذا الفهم إلى تصميم أو فيديو يمنح هويتك حضورًا واضحًا.
            أقيس نجاح عملي بقدرته على التعبير عنك.
          </p>
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
          <ul className="tools" aria-label="الأدوات التي أستخدمها">
            {TOOLS.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <figure className="media about-portrait">
          <img src="/img/approved_about-portrait-v2.webp" alt="صورة محمد إبراهيم" width={900} height={1100} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}

/* ===== Services: one row each, the row under the pointer fills with accent ===== */
export function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  return (
    <section id="services" className="section fit services" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead
          id="services-h"
          label="الخدمات"
          code="CH.05"
          title={<>من الفكرة <em>إلى التنفيذ</em></>}
          sub="تُحدد المخرجات النهائية حسب نطاق المشروع المتفق عليه. اضغط على أي خدمة لتطلبها مباشرة."
        />
        <ul className="service-list" onMouseLeave={() => setActiveIndex(0)}>
          {SERVICES.map((s, i) => (
            <li key={s.title} className={`service${activeIndex === i ? ' is-active' : ''}`}>
              <a
                href={waLink(`مرحبًا محمد، أريد خدمة: ${s.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
              >
                <span className="svc-no">{pad(i + 1)}</span>
                <span className="svc-title">{s.title}</span>
                <span className="svc-line">{s.line}</span>
                <span className="svc-out">{s.out}</span>
                <ArrowUpLeftIcon className="svc-icon" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ===== Partners: two marquee rows, paused on hover ===== */
export function Partners() {
  const half = Math.ceil(PARTNERS.length / 2)
  const rows = [PARTNERS.slice(0, half), PARTNERS.slice(half)]
  return (
    <section className="section partners" aria-labelledby="partners-h">
      <div className="wrap">
        <SectionHead
          id="partners-h"
          label="شركاء"
          title={<>علامات تركت معها <em>بصمة</em></>}
          sub="أكثر من 20 علامة وشريك في مصر والسعودية وليبيا والإمارات."
        />
      </div>
      <div className="marquee">
        {rows.map((row, r) => (
          <div key={r} className={`marquee-row${r ? ' is-reverse' : ''}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee-set" aria-hidden={copy === 1}>
                {row.map((p) => (
                  <li key={p}>
                    <img
                      src={`/partners/${p}.png`}
                      alt={copy ? '' : p.replace(/-/g, ' ')}
                      className={PARTNER_INK.has(p) ? 'ink' : undefined}
                      width={Math.min(140, Math.round((46 * PARTNER_SIZE[p][0]) / PARTNER_SIZE[p][1]))}
                      height={46}
                      loading="eager"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ===== Feedback: the real WhatsApp messages, readable as chat cards ===== */
const FEEDBACK_INTERVAL = 8000

export function Feedback() {
  const { open } = useViewer()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [isHeld, setHeld] = useState(false)
  const convo = FEEDBACK[index]
  const go = (step: number) => setIndex((i) => (i + step + FEEDBACK.length) % FEEDBACK.length)

  useEffect(() => {
    if (reduced || isHeld) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % FEEDBACK.length), FEEDBACK_INTERVAL)
    return () => window.clearTimeout(id)
  }, [index, reduced, isHeld])

  return (
    <section id="feedback" className="section fit feedback" aria-labelledby="feedback-h">
      <div className="wrap feedback-grid">
        <div className="feedback-copy">
          <p className="chapter">آراء العملاء<b>CH.06</b></p>
          <h2 id="feedback-h">رسائل حقيقية، <em>كما وصلت.</em></h2>
          <p className="sh-sub">رسائل من واتساب، نعرضها كمحادثات قابلة للقراءة بدل صور مصغّرة.</p>
          <div className="feedback-nav">
            <span className="feedback-count" aria-live="polite">{pad(index + 1)} / {pad(FEEDBACK.length)}</span>
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="الرسالة السابقة">
              <ArrowIcon className="flip" />
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => go(1)}>
              التالي <ArrowIcon />
            </button>
          </div>
          <ol className="feedback-dots" aria-hidden="true">
            {FEEDBACK.map((f, i) => (
              <li key={f.name} className={i === index ? 'is-on' : undefined} style={{ ['--d' as string]: `${FEEDBACK_INTERVAL}ms` }} />
            ))}
          </ol>
        </div>

        <figure
          className="chat"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <figcaption className="chat-head">
            <span className="chat-avatar" aria-hidden="true">{convo.name.replace(/^(Mr\/|Eng)\s*/, '').charAt(0)}</span>
            <span className="chat-who">
              <b>{convo.name}</b>
              <small>{convo.role}</small>
            </span>
            <button
              type="button"
              className="chat-src"
              onClick={() => open({ kind: 'image', src: convo.screenshot, title: `رسالة ${convo.name}` })}
            >
              الرسالة الأصلية
            </button>
          </figcaption>
          <ol key={index} className="chat-body">
            {convo.messages.map((m, i) => (
              <li key={i} className={`bubble from-${m.from}`} style={{ ['--i' as string]: i }}>
                <p>{m.text}</p>
                <time>{m.time}</time>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  )
}

/* ===== Process: keyframes on a timeline ===== */
export function Process() {
  return (
    <section className="section process" aria-labelledby="process-h">
      <div className="wrap">
        <SectionHead id="process-h" label="كيف نعمل معًا؟" title={<>ثلاث مراحل، <em>تايملاين واضح</em></>} />
        <ol className="keyframes">
          {PROCESS.map((p, i) => (
            <li key={p.title}>
              <span className="kf-mark" aria-hidden="true" />
              <span className="kf-no">KEYFRAME {pad(i + 1)}</span>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ===== FAQ: one centered column, first answer open ===== */
export function Faq() {
  return (
    <section className="section fit faq" aria-labelledby="faq-h">
      <div className="wrap faq-wrap">
        <SectionHead id="faq-h" label="أسئلة شائعة" title={<>قبل أن <em>نبدأ</em></>} />
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<PlusIcon /></summary>
              <div className="faq-a"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== Contact: "export settings" brief → WhatsApp ===== */
export function Contact() {
  const [service, setService] = useState(BRIEF_SERVICES[0])
  const [timing, setTiming] = useState(BRIEF_TIMING[2])
  const [note, setNote] = useState('')
  const [isCopied, setCopied] = useState(false)

  const message = [
    'مرحبًا محمد،',
    `الخدمة: ${service}`,
    `التسليم: ${timing}`,
    note.trim() ? `عن المشروع: ${note.trim()}` : '',
  ].filter(Boolean).join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  return (
    <section id="contact" className="section fit contact" aria-labelledby="contact-h">
      <div className="wrap">
        <SectionHead
          id="contact-h"
          label="المشروع القادم"
          code="CH.07"
          title={<>ما الذي تريد أن يراه الناس <em>في علامتك؟</em></>}
          sub="هوية تبدأ من الصفر، أو حضور يحتاج إلى تطوير، أو فيديو يستحق معالجة أفضل. أخبرني عن مشروعك لنحدد معًا نقطة البداية."
        />

        <form className="export" onSubmit={handleSubmit} aria-label="إعدادات مشروعك">
          <div className="export-fields">
            <fieldset>
              <legend>الخدمة <span>01 — SERVICE</span></legend>
              <div className="chip-row">
                {BRIEF_SERVICES.map((s) => (
                  <button key={s} type="button" className="chip chip-check" aria-pressed={service === s} onClick={() => setService(s)}>{s}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>التسليم <span>02 — DEADLINE</span></legend>
              <div className="chip-row">
                {BRIEF_TIMING.map((t) => (
                  <button key={t} type="button" className="chip chip-check" aria-pressed={timing === t} onClick={() => setTiming(t)}>{t}</button>
                ))}
              </div>
            </fieldset>
            <label className="field">
              <span>نبذة (اختياري) <span>03 — NOTES</span></span>
              <textarea rows={3} value={note} maxLength={600} onChange={(e) => setNote(e.target.value)} placeholder="مثال: متجر عطور جديد يحتاج شعارًا وهوية كاملة…" />
            </label>
          </div>

          <div className="export-summary">
            <p className="export-head">EXPORT SETTINGS</p>
            <p className="export-note">جهّز رسالتك في 30 ثانية — ستُفتح في واتساب جاهزة للإرسال، وتقدر تعدّلها قبل الإرسال.</p>
            <dl className="export-dl">
              <div><dt>الخدمة</dt><dd>{service}</dd></div>
              <div><dt>التسليم</dt><dd>{timing}</dd></div>
              <div><dt>الصيغة</dt><dd>واتساب</dd></div>
            </dl>
            <button type="submit" className="btn btn-wa export-send">
              <WhatsAppIcon /> أرسل على واتساب
            </button>
            <div className="mail-box">
              <span>أو راسلني على الإيميل</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <button type="button" className="icon-btn mail-copy" onClick={copyEmail} aria-label={isCopied ? 'تم نسخ الإيميل' : 'نسخ الإيميل'}>
                {isCopied ? <CheckIcon /> : <CopyIcon />}
              </button>
              <span className="visually-hidden" aria-live="polite">{isCopied ? 'تم نسخ الإيميل' : ''}</span>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
