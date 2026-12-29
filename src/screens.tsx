import { useState } from 'react'
import type { Lang, T } from './i18n'
import { load, store } from './storage'

export function Search({ t }: { t: T }) {
  return (
    <>
      <h1>{t.search}</h1>
      <input type="search" placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder} disabled />
      <p className="muted">{t.searchSoon}</p>
    </>
  )
}

export function Shelves({ t }: { t: T }) {
  const [shelf, setShelf] = useState<'want' | 'reading' | 'read'>('want')
  return (
    <>
      <h1>{t.shelves}</h1>
      <div className="segments">
        {(['want', 'reading', 'read'] as const).map((s) => (
          <button key={s} className={shelf === s ? 'active' : ''} onClick={() => setShelf(s)}>{t[s]}</button>
        ))}
      </div>
      <p className="card muted">{t.emptyShelf}</p>
    </>
  )
}

export function Goal({ t }: { t: T }) {
  const [count, setCount] = useState(() => Number(load('goal2027')) || 12)
  const [saved, setSaved] = useState(() => Boolean(load('goal2027')))
  const change = (d: number) => {
    setCount((c) => Math.min(365, Math.max(1, c + d)))
    setSaved(false)
  }
  return (
    <>
      <h1>{t.goalTitle}</h1>
      <div className="card goal">
        <div className="stepper">
          <button aria-label={t.less} onClick={() => change(-1)}>−</button>
          <output>{count}</output>
          <button aria-label={t.more} onClick={() => change(1)}>+</button>
        </div>
        <p>{t.books}</p>
        <p className="muted">{t.perMonth}: {Math.round((count / 12) * 10) / 10}</p>
      </div>
      <button className="primary" onClick={() => { store('goal2027', String(count)); setSaved(true) }}>{t.save}</button>
      {saved && <p role="status" className="muted">✓ {t.saved}</p>}
    </>
  )
}

export function Profile({ t, lang, setLang }: { t: T; lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <>
      <h1>{t.profile}</h1>
      <p className="card muted">{t.accountSoon}</p>
      <label className="card">
        {t.language}
        <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
          <option value="uk">Українська</option>
          <option value="en">English</option>
        </select>
      </label>
      <div className="card">
        <b>{t.install}</b>
        <p>{t.installText}</p>
      </div>
    </>
  )
}
