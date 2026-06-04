import { useState } from 'react';
import { Logo, Social, Outline } from './Arrow';

const NAV_LINKS = [
  { key: 'home', label: 'Home' },
  { key: 'menu', label: 'Menu' },
  { key: 'blog', label: 'Blogs', sub: ['2 Columns', 'Sidebar Post'] },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export function NavBar({ dark, onOpen, onNav }) {
  return (
    <header className={'fz-nav' + (dark ? ' is-dark' : '')}>
      <div className="fz-nav__inner">
        <div className="fz-nav__left">
          <a className="fz-nav__logo" href="#" onClick={e => { e.preventDefault(); onNav('home'); }}>
            <Logo light={dark} h={34} />
          </a>
          <button className="fz-burger" onClick={onOpen} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
        <div className="fz-nav__right">
          <span className="fz-nav__phone">+86 852 346 000</span>
          <Outline light={dark} style={{ fontSize: 22, padding: '10px 26px' }}>Reservations</Outline>
        </div>
      </div>
    </header>
  );
}

export function NavOverlay({ open, onClose, onNav }) {
  return (
    <div className={'fz-overlay' + (open ? ' is-open' : '')}>
      <div className="fz-overlay__bg" style={{ backgroundImage: 'url(/assets/food-spices.jpg)' }} />
      <div className="fz-overlay__scrim" />
      <button className="fz-overlay__close" onClick={onClose} aria-label="Close menu">
        <span /><span />
      </button>
      <div className="fz-overlay__content">
        <nav className="fz-overlay__nav">
          {NAV_LINKS.map(l => (
            <div key={l.key} className="fz-navitem">
              <button onClick={() => { onNav(l.key); onClose(); }}>
                <span className="fz-navitem__dot" />{l.label}
              </button>
              {l.sub && (
                <div className="fz-navitem__sub">
                  {l.sub.map(s => <span key={s}>{s}</span>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <aside className="fz-overlay__widget">
          <div className="fz-widget-title">Contact</div>
          <p>+86 852 346 000<br />info@foodzero.com</p>
          <p>1959 Sepulveda Blvd.<br />Culver City, CA, 90230</p>
          <Social light />
        </aside>
      </div>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="fz-footer">
      <div className="fz-footer__grid">
        <div className="fz-footer__brand">
          <div className="fz-footer__stack">Food<br />Zero.</div>
        </div>
        <div className="fz-footer__col">
          <div className="fz-widget-title" style={{ color: '#fff' }}>Contact</div>
          <p>+1 +86 852 346 000<br />info@foodzero.com</p>
        </div>
        <div className="fz-footer__sub">
          <h3>Never Miss a Recipe</h3>
          <div className="fz-footer__subform">
            <input
              className="fz-field"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button
              className="fz-btn fz-btn--filled"
              style={{ fontSize: 24, whiteSpace: 'nowrap', borderColor: '#fff' }}
              onClick={() => setSubscribed(true)}
            >
              {subscribed ? 'Subscribed ✓' : 'Subscribe'}
            </button>
          </div>
          <p className="fz-footer__fine">Join our subscribers and get best recipe delivered each week!</p>
        </div>
      </div>
      <div className="fz-footer__rule" />
      <div className="fz-footer__bottom">
        <span>© 2026 Zero Inc. All rights Reserved</span>
        <Social light />
      </div>
    </footer>
  );
}
