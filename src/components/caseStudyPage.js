import React, { useEffect } from 'react';
import Navigation from './navigation';
import BackButton from './backButton';
import '../styles/leadership.scss';
import '../styles/case-study.scss';

const BYLINE = 'Dhanashree Chatrani · Senior Manager, Product Engineering';

export function Section({ eyebrow, title, lede, children }) {
  return (
    <section className="lp-section">
      <p className="lp-eye">{eyebrow}</p>
      <h2>{title}</h2>
      {lede && <p className="lp-lede lp-lede-small">{lede}</p>}
      {children}
    </section>
  );
}

export function Cards({ items, columns = 2 }) {
  return (
    <div className={`lp-grid ${columns === 2 ? 'cs-g2' : `lp-g${columns}`} cs-block`}>
      {items.map(({ tag, title, text, points }) => (
        <article className="lp-card" key={title}>
          {tag && <span className="lp-tag">{tag}</span>}
          <h3>{title}</h3>
          {text && <p className="lp-mute cs-last">{text}</p>}
          {points && (
            <ul className="cs-list">
              {points.map(point => <li key={point}>{point}</li>)}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export function Stats({ items }) {
  return (
    <div className="lp-grid lp-g4 lp-stat-grid">
      {items.map(([value, description]) => (
        <article className="lp-card lp-stat" key={description}>
          <b>{value}</b>
          <span>{description}</span>
        </article>
      ))}
    </div>
  );
}

export function Flow({ steps }) {
  return (
    <div className={`lp-flow cs-flow-${steps.length}`}>
      {steps.map(([label, title, text]) => (
        <article className="lp-step" key={`${label}-${title}`}>
          <i>{label}</i>
          <h3>{title}</h3>
          {text && <p>{text}</p>}
        </article>
      ))}
    </div>
  );
}

export function Figure({ src, alt, caption, narrow }) {
  return (
    <figure className={`cs-figure cs-image${narrow ? ' cs-narrow' : ''}`}>
      <img src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Tags({ items }) {
  return <ul className="cs-tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function CaseStudyPage({ eyebrow, title, lede, stats, theme, hero, children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className={`leadership-page${theme ? ` cs-theme-${theme}` : ''}`}>
      <Navigation />
      <main className="leadership-content">
        <div className="leadership-wrap">
          <section className="lp-section lp-hero">
            <BackButton />
            <p className="lp-eye">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lp-lede">{lede}</p>
            <p className="lp-by">{BYLINE}</p>
            {stats && <Stats items={stats} />}
            {hero}
          </section>
          {children}
          <footer className="lp-footer">{BYLINE}</footer>
        </div>
      </main>
    </div>
  );
}

export default CaseStudyPage;
