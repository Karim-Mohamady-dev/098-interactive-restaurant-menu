import { useEffect, useState } from 'react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Dish = { title: string; price: string; note: string; tags: string }
type Item = { title: string; text: string }
type Stat = { value: string; label: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '098-lang'
const COOKIE = '098-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }

  const dishes = list<Dish>('menu.items')
  const stats = list<Stat>('stats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#menu', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Wajba" nav={nav} />
      <main>
        <section className="relative">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="px-5 py-14 lg:py-20 lg:ps-12 lg:pe-10">
              <p className="mono text-accent">{t('hero.eyebrow')}</p>
              <h1 className="mt-4 max-w-xl text-4xl sm:text-5xl">{t('hero.title')}</h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">{t('hero.subtitle')}</p>
              <div className="mt-7 max-w-md"><LeadForm t={t} list={list} email={lead.email} setEmail={lead.setEmail} error={lead.error} sent={lead.sent} submit={lead.submit} id="email-hero" label={t('form.button')} /></div>
              <p className="mono mt-3 text-muted">{t('hero.proof')}</p>
              <p className="mono mt-6 text-muted">{t('hero.trust')}</p>
            </div>
            <div className="relative min-h-[300px] lg:min-h-[520px]">
              <img src="/photos/hero-dish.jpg" alt={t('hero.photoAlt')} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>

          <div id="menu" className="relative z-10 mx-auto -mt-16 max-w-5xl px-5 lg:-mt-24">
            <div className="rounded-[var(--radius)] border border-line bg-panel p-5 shadow-[0_20px_50px_-40px_rgba(31,24,16,0.8)] sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <p className="mono text-accent">{t('menu.label')}</p>
                <p className="mono text-muted">{t('hero.caption')}</p>
              </div>
              <ul>
                {dishes.map((d) => (
                  <li key={d.title} className="border-b border-line py-3 last:border-0">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-base font-semibold">{d.title}</h3>
                      <span className="dotted flex-1" />
                      <span className="mono shrink-0">{d.price}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{d.note}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {d.tags.split('·').map((tag) => (
                        <span key={tag} className="chip mono text-muted">{tag.trim()}</span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mono mt-3 text-muted">{t('menu.note')} · {t('misc.demo')}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pt-14">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {['dish-1.jpg', 'dish-2.jpg', 'dish-3.jpg', 'dish-4.jpg'].map((p) => (
              <img key={p} src={`/photos/${p}`} alt="" className="h-32 w-full rounded-[var(--radius)] object-cover sm:h-40" loading="lazy" />
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-panel py-10 mt-14">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-accent sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mono mx-auto max-w-6xl px-5 pt-5 text-muted">{t('stats.note')}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('problem.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('problem.title')}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{t('problem.text')}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p.title} className="border-t border-line pt-4">
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('features.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="rounded-[var(--radius)] border border-line bg-paper p-5">
                  <h3 className="text-base font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('steps.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
          <ol className="mt-9 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('social.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.name} className="border-t border-line pt-4">
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <img src={`/photos/${q.avatar}`} alt="" className="size-9 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm font-semibold">{q.name}</p>
                      <p className="mono text-muted">{q.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-table.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Wajba" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}
