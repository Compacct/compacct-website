import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

export default function ModuleExplorer({ mods, art }: { mods: { name: string; text: string }[]; art?: ComponentChildren }) {
  const [i, setI] = useState(0);
  const cur = mods[i];
  return (
    <div className="mx">
      <div className="mx__list" role="tablist" aria-label="Modules" aria-orientation="vertical">
        {mods.map((m, k) => (
          <button
            key={m.name}
            type="button"
            role="tab"
            id={`mx-tab-${k}`}
            aria-selected={k === i}
            aria-controls="mx-panel"
            className="mx__item"
            onClick={() => setI(k)}
            onMouseEnter={() => { if (window.matchMedia('(min-width: 981px)').matches) setI(k); }}
          >
            <span>{String(k + 1).padStart(2, '0')}</span>
            <span>{m.name}</span>
            <span aria-hidden="true" style={{ color: 'var(--blue)' }}>→</span>
          </button>
        ))}
      </div>
      <div className="card mx__panel" id="mx-panel" role="tabpanel" aria-labelledby={`mx-tab-${i}`} aria-live="polite">
        {art}
        <div>
          <h3>{cur.name}</h3>
          <p>{cur.text}</p>
          <a className="btn btn--primary" style={{ alignSelf: 'flex-start', marginTop: 8 }} href="/book-a-demo/">Book A Demo <i>→</i></a>
        </div>
      </div>
    </div>
  );
}
