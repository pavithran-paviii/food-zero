export function Arrow({ color = 'var(--olive-900)', w = 46, dir = 'right' }) {
  return (
    <svg
      viewBox="0 0 46 26"
      width={w}
      height={w * 26 / 46}
      fill={color}
      style={{ transform: dir === 'left' ? 'scaleX(-1)' : 'none', display: 'block' }}
    >
      <path d="M33.3 0l-2.7 2.8 8.3 8.3H0v3.9h38.9l-8.3 8.3 2.7 2.7L46.3 13 33.3 0z" />
    </svg>
  );
}

export function Filled({ children, onClick, style }) {
  return (
    <button onClick={onClick} className="fz-btn fz-btn--filled" style={style}>
      {children}
    </button>
  );
}

export function Outline({ children, onClick, style, light }) {
  return (
    <button
      onClick={onClick}
      className={'fz-btn fz-btn--outline' + (light ? ' is-light' : '')}
      style={style}
    >
      {children}
    </button>
  );
}

export function ArrowLink({ children, onClick }) {
  return (
    <button className="fz-arrowlink" onClick={onClick}>
      <span>{children}</span>
      <Arrow w={34} />
    </button>
  );
}

export function Field({ placeholder, value, onChange, type = 'text' }) {
  return (
    <input
      className="fz-field"
      placeholder={placeholder}
      value={value}
      onChange={e => onChange && onChange(e.target.value)}
      type={type}
    />
  );
}

export function Dropdown({ value, options, onChange }) {
  return (
    <div className="fz-field fz-dropdown">
      <select value={value} onChange={e => onChange && onChange(e.target.value)}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span className="fz-chev">▾</span>
    </div>
  );
}

export function Headline({ title, sub, align = 'center', dark }) {
  return (
    <div
      className="fz-headline"
      style={{ textAlign: align, alignItems: align === 'center' ? 'center' : 'flex-start' }}
    >
      <h2 style={{ color: dark ? '#fff' : 'var(--ink)' }}>{title}</h2>
      {sub && (
        <p
          className="fz-headline__sub"
          style={{ color: dark ? 'rgba(255,255,255,.8)' : 'var(--gray-600)' }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function Logo({ light, h = 30 }) {
  return (
    <img
      src="/assets/logo-foodzero.svg"
      alt="FoodZero"
      style={{ height: h, width: 'auto', filter: light ? 'invert(1) brightness(2)' : 'none', display: 'block' }}
    />
  );
}

export function Social({ light }) {
  const icons = ['instagram', 'twitter', 'facebook', 'youtube'];
  return (
    <div className="fz-social">
      {icons.map(i => (
        <a key={i} href="#" onClick={e => e.preventDefault()}>
          <img
            src={`/assets/icon-${i}.svg`}
            alt={i}
            style={{ filter: light ? 'invert(1) brightness(2)' : 'none' }}
          />
        </a>
      ))}
    </div>
  );
}
