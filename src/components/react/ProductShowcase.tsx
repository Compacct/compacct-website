import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { Product } from '../../data/site';

export default function ProductShowcase({ products, erp, crm, pos, hrms }: { products: Product[]; erp?: ComponentChildren; crm?: ComponentChildren; pos?: ComponentChildren; hrms?: ComponentChildren }) {
  const art: Record<string, ComponentChildren> = { 'compacct-erp': erp, 'compacct-crm': crm, 'compacct-pos': pos, 'compacct-hrms': hrms };
  const [i, setI] = useState(0);
  const n = products.length;
  return (
    <div>
      <div className="tabs">
        <div className="tabs__list" role="tablist" aria-label="Solutions">
          {products.map((p, k) => (
            <button key={p.slug} type="button" role="tab" id={`ps-tab-${k}`} aria-controls={`ps-pane-${k}`} aria-selected={k === i} className="tab" onClick={() => setI(k)}>
              {p.name}
            </button>
          ))}
        </div>
        <button type="button" className="round" aria-label="Previous solution" onClick={() => setI((i + n - 1) % n)}>←</button>
        <button type="button" className="round" aria-label="Next solution" onClick={() => setI((i + 1) % n)}>→</button>
      </div>

      <div className="stack">
        {products.map((p, k) => {
          const on = k === i;
          return (
            <div
              key={p.slug}
              id={`ps-pane-${k}`}
              role="tabpanel"
              aria-labelledby={`ps-tab-${k}`}
              {...(on ? {} : { 'data-hidden': 'true', 'aria-hidden': true, inert: true })}
              className="show"
              style={{ transform: on ? 'none' : `translateX(${k < i ? -30 : 30}px)` }}
            >
              <div className="card show__feature">
                {art[p.slug]}
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <a className="btn btn--primary" style={{ alignSelf: 'flex-start' }} href={`/${p.slug}/`}>Know More <i>→</i></a>
                </div>
              </div>
              <div className="show__mods">
                <div className="label">Popular modules</div>
                {p.modules.map((m, x) => (
                  <a key={m} className="mod" href={`/${p.slug}/`}>
                    <b>{String(x + 1).padStart(2, '0')}</b>
                    <span>{m}</span>
                    <span aria-hidden="true" style={{ flex: 'none', color: 'var(--blue)' }}>→</span>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
