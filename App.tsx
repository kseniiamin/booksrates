import { useEffect, useState } from 'react'
import { dict, type Lang } from './i18n'
import { load, store } from './storage'
import { Search, Shelves, Goal, Profile } from './screens'

const tabs = [
  { id: 'search', icon: '🔍' },
  { id: 'shelves', icon: '📚' },
  { id: 'goal', icon: '🎯' },
  { id: 'profile', icon: '👤' },
] as const

export default function App() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('goal')
  const [lang, setLang] = useState<Lang>(() => {
    const saved = load('lang')
    if (saved === 'uk' || saved === 'en') return saved
    return navigator.language.startsWith('uk') ? 'uk' : 'en'
  })
  const t = dict[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    store('lang', lang)
  }, [lang])

  return (
    <div className="app">
      <header>
        <strong>BooksRates</strong>
        <button className="lang" onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}>
          {lang === 'uk' ? 'EN' : 'УКР'}
        </button>
      </header>
      <main>
        {tab === 'search' && <Search t={t} />}
        {tab === 'shelves' && <Shelves t={t} />}
        {tab === 'goal' && <Goal t={t} />}
        {tab === 'profile' && <Profile t={t} lang={lang} setLang={setLang} />}
      </main>
      <nav>
        {tabs.map(({ id, icon }) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
            <span aria-hidden>{icon}</span>
            {t[id]}
          </button>
        ))}
      </nav>
    </div>
  )
}
