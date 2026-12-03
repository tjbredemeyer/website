import React from 'react';
import {
  HUBSPOT,
  LINKEDIN,
  MAILTO,
  PLAIN_LINE,
  TEICOR,
  X,
  bios,
  nav,
} from './content.js';
import { photos } from './photos.js';

function externalProps(href) {
  if (href.startsWith('http')) {
    return { target: '_blank', rel: 'noopener noreferrer' };
  }
  return {};
}

export function OutLink({ href, className, children }) {
  const external = href.startsWith('http');
  return (
    <a className={className} href={href} {...externalProps(href)}>
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="TJ Bredemeyer, home">
      <span className="wordmark-mark" aria-hidden="true">TJ</span>
      <span className="wordmark-name" aria-hidden="true">Bredemeyer</span>
    </a>
  );
}

function NavLinks({ path }) {
  return nav.map((item) => (
    <a key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined}>
      {item.label}
    </a>
  ));
}

export function Header({ path }) {
  return (
    <header className="site-header">
      <div className="header-bar">
        <Wordmark />
        <nav className="nav-desktop" aria-label="Primary">
          <NavLinks path={path} />
        </nav>
        <div className="header-actions">
          <details className="nav-mobile">
            <summary>
              <span>Menu</span>
              <span className="menu-icon" aria-hidden="true" />
            </summary>
            <nav aria-label="Primary">
              <NavLinks path={path} />
            </nav>
          </details>
          <OutLink className="btn btn-primary" href={HUBSPOT}>
            Get in touch
          </OutLink>
        </div>
      </div>
    </header>
  );
}

export function SellingHeadline({ as: Tag = 'h1', className = '' }) {
  return (
    <Tag className={`display ${className}`.trim()}>
      Run it like
      <br />
      you're
      <br />
      <span className="display-accent">selling it.</span>
    </Tag>
  );
}

export function Footer() {
  return (
    <footer className="site-footer on-ink">
      <div className="wrap footer-inner">
        <SellingHeadline as="p" className="display-footer" />
        <p className="plain-line footer-plain">{PLAIN_LINE}</p>
        <nav aria-label="Footer">
          <ul className="footer-nav">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="footer-links">
          <li>
            <OutLink href={HUBSPOT}>Get in touch</OutLink>
          </li>
          <li>
            <a href={MAILTO}>tj@teicor.com</a>
          </li>
          <li>
            <OutLink href={TEICOR}>teicor.com</OutLink>
          </li>
          <li>
            <OutLink href={LINKEDIN}>LinkedIn</OutLink>
          </li>
          <li>
            <OutLink href={X}>X</OutLink>
          </li>
        </ul>
        <p className="legal">© 2026 TJ Bredemeyer</p>
      </div>
    </footer>
  );
}

export function Photo({ id, priority = false, frame = '' }) {
  const photo = photos[id];
  const img = (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
    />
  );
  return (
    <figure className={`photo photo-${id} ${frame}`.trim()}>
      {photo.webp ? (
        <picture>
          <source type="image/webp" srcSet={photo.webp} sizes={photo.sizes} />
          {img}
        </picture>
      ) : (
        img
      )}
    </figure>
  );
}

export function Actions({ children }) {
  return <div className="actions">{children}</div>;
}

export function CopyButton({ text, label }) {
  const [ready, setReady] = React.useState(false);
  const [state, setState] = React.useState('Copy');

  React.useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setState('Copied');
    } catch {
      setState('Copy failed');
    }
    window.setTimeout(() => setState('Copy'), 2000);
  }

  return (
    <button type="button" className="btn btn-line btn-small" aria-live="polite" onClick={onCopy}>
      {state}
      <span className="sr-only"> {label} bio</span>
    </button>
  );
}

export function BioList({ heading }) {
  return (
    <section className="section-pad rule-top" id="bios" aria-labelledby="bios-heading">
      <div className="wrap">
        <h2 id="bios-heading" className="h2">
          {heading}
        </h2>
        <div className="bio-list">
          {bios.map((bio) => (
            <article key={bio.id} className="bio" aria-labelledby={`bio-${bio.id}`}>
              <div className="bio-head">
                <h3 id={`bio-${bio.id}`} className="label-heading">
                  {bio.label}
                </h3>
                <CopyButton text={bio.text} label={bio.label} />
              </div>
              <p className="bio-copy">{bio.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
