import { useState } from 'preact/hooks';
import type { IndustryGroup } from '../../data/site';

export default function IndustryAccordion({ groups }: { groups: IndustryGroup[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="ind">
      {groups.map((g, k) => {
        const open = k === on;
        return (
          <div key={g.title} className={`ind__panel${open ? ' is-on' : ''}`} style={{ background: g.bg }}>
            <button
              type="button"
              className="ind__tab"
              aria-expanded={open}
              aria-controls={`ind-body-${k}`}
              onClick={() => setOn(open ? -1 : k)}
              onMouseEnter={() => { if (window.matchMedia('(min-width: 981px)').matches) setOn(k); }}
            >
              <span className="n">{String(k + 1).padStart(2, '0')}</span>
              <span className="t">{g.title}</span>
              <span className="p" aria-hidden="true">+</span>
            </button>
            <div className="ind__body" id={`ind-body-${k}`}>
              <h3>{g.title}</h3>
              {g.items.map((it) => (
                <a key={it.slug} className="ind__item" href={`/${it.slug}/`} style={{ color: 'inherit' }}>
                  <h4>{it.name}</h4>
                  <p>{it.text}</p>
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
