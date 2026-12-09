import { useEffect, useRef, useState } from 'react';
import { campaign, lookbook, performance, story } from '../data/content';
import '../styles/editorial.css';

// Reveal each element as it enters the storefront's scroll frame.
export function useEntrance() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
        element.dataset.entered = 'true';
        observer.disconnect();
      }
    }, { root: element.closest('.stage'), threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function HeadingLines({ lines, accentWords = [] }) {
  return lines.map((line, index) => (
    <span className="heading-line" key={index} dir="auto">
      <span>{line.split(/(\s+)/u).map((word, i) => accentWords.includes(word.toLowerCase())
        ? <span className="cut-word" key={i}>{word}</span> : word)}</span>{index < lines.length - 1 ? ' ' : ''}
    </span>
  ));
}

function StoryPhoto({ src, alt, index }) {
  const photo = useEntrance();
  return <div ref={photo} className={`story-photo story-photo--${index + 1}`}>
    <img src={src} alt={alt} decoding="async" />
  </div>;
}

function StoryNote({ position, children }) {
  const note = useEntrance();
  return <p ref={note} className={`story-note story-note--${position}`} dir="auto">{children}</p>;
}

export function Story() {
  return (
    <section className="story screen" id="story" aria-labelledby="story-title">
      <h2 className="story-word" id="story-title" dir="auto">{story.word}</h2>
      {story.images.map(({ src, alt }, index) => (
        <StoryPhoto src={src} alt={alt} index={index} key={src} />
      ))}
      <StoryNote position="top">{story.topNote}</StoryNote>
      <StoryNote position="bottom">{story.bottomNote}</StoryNote>
    </section>
  );
}

function EditorialCaption({ lines }) {
  const caption = useEntrance();
  return <h3 className="editorial-caption" ref={caption}><HeadingLines lines={lines} /></h3>;
}

function PerformanceCard({ card, index, onOpenCollection }) {
  const element = useEntrance();
  return (
    <a ref={element} className={`editorial-card editorial-card--${index + 1}`} href="#collection"
      onClick={(event) => { event.preventDefault(); onOpenCollection(card.category); }}
      aria-label={`${card.link} — ${card.title.join(' ')}`}>
      <img className="editorial-image" src={card.image} alt={card.alt} decoding="async" />
      <span className="editorial-issue">{card.issue}<br />{card.year}</span>
      <EditorialCaption lines={card.title} />
      <span className="editorial-link">{card.link}</span>
    </a>
  );
}

export function Performance({ onOpenCollection }) {
  const section = useEntrance();
  return (
    <section className="performance" id="performance" aria-labelledby="performance-title">
      <header className="performance-heading" ref={section}>
        <div>
          <p className="eyebrow">{performance.eyebrow}</p>
          <h2 className="display-title" id="performance-title"><HeadingLines lines={performance.title} accentWords={performance.accentWords} /></h2>
        </div>
        <p className="performance-note" dir="auto">{performance.note}</p>
      </header>
      <div className="performance-grid">
        {performance.cards.map((card, index) => (
          <PerformanceCard key={card.image} card={card} index={index} onOpenCollection={onOpenCollection} />
        ))}
      </div>
    </section>
  );
}

function Marquee({ words, variant }) {
  return (
    <div className={`marquee marquee--${variant}`} aria-hidden="true">
      {words.map((word, i) => <div className="marquee-row" key={i}>
        <div className="marquee-track">
          {[0, 1, 2, 3].map(copy => <span key={copy}>{word} </span>)}
        </div>
      </div>)}
    </div>
  );
}

export function Campaign() {
  const section = useEntrance();
  return (
    <section className="poster-screen campaign screen" id="campaign" aria-labelledby="campaign-title">
      <Marquee words={campaign.marquee} variant="campaign" />
      <div className="poster campaign-poster" ref={section}>
        <img src={campaign.image} alt={campaign.alt} decoding="async" />
        <div className="campaign-copy">
          <span className="campaign-mark">{campaign.logo}</span>
          <p className="eyebrow">{campaign.kicker}</p>
          <h2 id="campaign-title"><HeadingLines lines={campaign.headline} accentWords={campaign.accentWords} /></h2>
        </div>
      </div>
    </section>
  );
}

function PlayerIcon({ play }) {
  return <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
    {play ? <path d="m5 3 8 5-8 5z" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" />}
  </svg>;
}

export function Lookbook() {
  const section = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduced(motion.matches);
    const onVisibility = () => setVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      root: section.current.closest('.stage'), threshold: 0.3,
    });
    observer.observe(section.current);
    motion.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(() => {
    if (paused || reduced || !inView || !visible || lookbook.looks.length < 2) return;
    const timer = setInterval(() => setActive(index => (index + 1) % lookbook.looks.length), lookbook.intervalMs);
    return () => clearInterval(timer);
  }, [paused, reduced, inView, visible]);
  const look = lookbook.looks[active];
  return (
    <section className="poster-screen lookbook screen" id="lookbook" ref={section} aria-label={lookbook.label}
      data-paused={paused || reduced || !inView || !visible}>
      <h2 className="sr-only">{lookbook.label}</h2>
      <Marquee words={lookbook.marquee} variant="lookbook" />
      <div className="poster look-poster">
        {lookbook.looks.map((item, index) => (
          <img key={item.image} className="look-image" data-active={index === active} data-direction={index % 2 ? 'down' : 'up'}
            src={item.image} alt={index === active ? item.name : ''} decoding="async" />
        ))}
        {lookbook.looks.map((item, index) => item.mask && (
          <img key={item.mask} className="look-image look-foreground" aria-hidden="true" alt=""
            data-active={index === active} data-direction={index % 2 ? 'down' : 'up'} src={item.image}
            style={{ maskImage: `url("${item.mask}")` }} decoding="async" />
        ))}
        <div className="look-metadata">
          <p className="meta-piece meta-piece--name" dir="auto">{look.name}</p>
          <p className="meta-piece meta-piece--date">{lookbook.date[0]}<br />{lookbook.date[1]}</p>
          <p className="meta-piece meta-piece--season">{lookbook.season[0]}<br />{lookbook.season[1]}</p>
          <p className="meta-piece meta-piece--shoe" dir="auto">● {look.detail}</p>
        </div>
        <div className="look-controls">
          {!reduced && <button type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play lookbook' : 'Pause lookbook'}><PlayerIcon play={paused} /></button>}
          <button type="button" aria-label="Next look" onClick={() => {
            setPaused(true);
            setActive((active + 1) % lookbook.looks.length);
          }}>→</button>
        </div>
      </div>
    </section>
  );
}
