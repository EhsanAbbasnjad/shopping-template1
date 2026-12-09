import { useEffect, useRef, useState } from 'react'
import { hero } from '../data/hero'
import '../styles/hero.css'

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 9h14l1.1 11.1a1 1 0 0 1-1 1.1H4.9a1 1 0 0 1-1-1.1L5 9Z" />
      <path d="M8.2 9V7a3.8 3.8 0 0 1 7.6 0v2" />
    </svg>
  )
}

function HeroFilm({ filmRef, film }) {
  const player = useRef(null)

  function onClose() {
    player.current.pause()
    player.current.currentTime = 0
  }

  return (
    <dialog
      className="hero-film-dialog"
      ref={filmRef}
      aria-label={film.title}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) filmRef.current.close()
      }}
    >
      <div className="hero-film-window">
        <button className="hero-film-close" type="button" onClick={() => filmRef.current.close()} aria-label={film.closeLabel}>×</button>
        <video ref={player} src={film.src} controls playsInline preload="none" aria-label={film.title} />
      </div>
    </dialog>
  )
}

export default function Hero({ onOpenCollection, onOpenAccount, onOpenBag, bagCount = 0 }) {
  const menu = useRef(null)
  const film = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = hero.navigation

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 801px)')
    const update = () => { if (wide.matches && menu.current?.open) menu.current.close() }
    wide.addEventListener('change', update)
    return () => wide.removeEventListener('change', update)
  }, [])

  function choose(action) {
    if (menu.current?.open) menu.current.close()
    action?.()
  }

  function browse(category) {
    choose(() => {
      if (onOpenCollection) onOpenCollection(category)
      else document.getElementById('collection')?.scrollIntoView()
    })
  }

  function showFilm() {
    const dialog = film.current
    dialog.showModal()
    dialog.querySelector('video').play().catch(() => { /* Native controls remain available. */ })
  }

  const navItems = items => items.map(item => (
    <button key={item.category} type="button" onClick={() => browse(item.category)}>{item.label}</button>
  ))

  return (
    <section className="hero-screen" id="home" aria-labelledby="hero-title" data-enter>
      <div className="hero-field">
        <div className="hero-rays" aria-hidden="true" />
        <img className="hero-athlete" src={hero.portrait} alt={hero.portraitAlt} width="1230" height="1278" fetchPriority="high" />
        <header className="hero-header">
          <div className="hero-notch" aria-hidden="true">
            <svg viewBox="0 0 300 40" preserveAspectRatio="none"><path fill="currentColor" d="M0 0h300c-5 0-8 2-12 6l-28 29c-4 4-7 5-12 5H52c-5 0-8-1-12-5L12 6C8 2 5 0 0 0Z" /></svg>
          </div>
          <a className="hero-wordmark" href="#home" aria-label={hero.brand + ' · ' + nav.homeLabel}>{hero.brand}</a>
          <nav className="hero-nav-left" aria-label={nav.menuLabel}>{navItems(nav.primary)}</nav>
          <button className="hero-menu-trigger" type="button" aria-expanded={menuOpen} aria-haspopup="dialog" aria-controls="hero-menu" onClick={() => { menu.current.showModal(); setMenuOpen(true) }}>
            <span className="hero-menu-glyph" aria-hidden="true" />{nav.menu}
          </button>
          {/* Temporarily hidden: seasonal, accessories, account, and bag.
          <div className="hero-nav-right">
            <nav className="hero-nav-secondary" aria-label={nav.secondary.map(item => item.label).join(', ')}>{navItems(nav.secondary)}</nav>
            <div className="hero-utilities">
              <button type="button" className="hero-account" onClick={() => onOpenAccount?.()}>{nav.account}</button>
              <button type="button" className="hero-bag" onClick={() => onOpenBag?.()} aria-label={nav.bag + (bagCount ? ' (' + bagCount + ')' : '')}>
                <BagIcon />{bagCount > 0 && <span className="hero-bag-count">{bagCount}</span>}
              </button>
            </div>
          </div>
          */}
        </header>
        <div className="hero-copy">
          <h1 id="hero-title" dir="auto">
            {hero.title.map((line, i) => <span className="hero-line" key={i}>{line.text}{line.accent && <span className="hero-accent">{line.accent}</span>}{i < hero.title.length - 1 ? ' ' : ''}</span>)}
          </h1>
          <div className="hero-actions">
            <button type="button" onClick={() => browse('All')}>{hero.actions.shop}</button>
            <a href="#story">{hero.actions.explore}</a>
          </div>
        </div>
        <aside className="hero-note">
          <div className="hero-faces" aria-hidden="true">
            {hero.faces.map(src => <img src={src} width="96" height="96" alt="" key={src} />)}
          </div>
          <p dir="auto">{hero.note}</p>
        </aside>
        <button className="hero-preview" type="button" onClick={showFilm} aria-label={hero.film.playLabel} aria-haspopup="dialog">
          <img src={hero.film.poster} width="160" height="103" alt="" />
          <span className="hero-play" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M4.6 2.8c0-.7.7-1 1.3-.7L14 7.2c.6.4.6 1.2 0 1.6l-8.1 5.1c-.6.3-1.3 0-1.3-.7Z" /></svg></span>
        </button>
      </div>
      <HeroFilm filmRef={film} film={hero.film} />
      <dialog ref={menu} className="hero-mobile-menu" id="hero-menu" aria-label={nav.menuLabel} onClose={() => setMenuOpen(false)} onClick={event => { if (event.target === event.currentTarget) menu.current.close() }}>
        <div className="hero-menu-panel">
          <div className="hero-menu-head"><span>{hero.brand}</span><button type="button" onClick={() => menu.current.close()}>{nav.close} ×</button></div>
          <nav aria-label={nav.menuLabel}>{navItems(nav.primary)}{/* {navItems(nav.secondary)} */}</nav>
          {/* <button type="button" className="hero-menu-account" onClick={() => choose(onOpenAccount)}>{nav.account}</button> */}
        </div>
      </dialog>
    </section>
  )
}
