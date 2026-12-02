import { useEffect, useRef, useState } from 'preact/hooks';
import type { Story } from '../../data/site';

// Works for any number of stories: the name chips scroll sideways, arrows and arrow keys step through them.
export default function CustomerStories({ stories }: { stories: Story[] }) {
  const [i, setI] = useState(0);
  const n = stories.length;
  const strip = useRef<HTMLDivElement>(null);
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [i]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };

  return (
    <div>
      <div className="cs-nav">
        <div className="chips" role="tablist" aria-label="Customers" ref={strip} onKeyDown={onKey}>
          {stories.map((s, k) => (
            <button key={s.name} type="button" role="tab" id={`cs-tab-${k}`} aria-controls={`cs-pane-${k}`} aria-selected={k === i} tabIndex={k === i ? 0 : -1} className="chip" onClick={() => setI(k)}>
              {s.name}
            </button>
          ))}
        </div>
        {n > 1 && (
          <div className="cs-ctrl">
            <span className="cs-count" aria-live="polite">{i + 1} / {n}</span>
            <button type="button" className="round" aria-label="Previous story" onClick={() => go(i - 1)}>←</button>
            <button type="button" className="round round--solid" aria-label="Next story" onClick={() => go(i + 1)}>→</button>
          </div>
        )}
      </div>
      <div className="stack">
        {stories.map((s, k) => {
          const on = k === i;
          return (
            <div
              key={s.name}
              id={`cs-pane-${k}`}
              role="tabpanel"
              aria-labelledby={`cs-tab-${k}`}
              className="story"
              {...(on ? {} : { 'data-hidden': 'true', 'aria-hidden': true, inert: true })}
              style={{ transform: on ? 'none' : 'translateY(16px)' }}
            >
              <div className="story__visual">
                <div className="story__logo"><img src={`/clients/${s.slug}.webp`} alt={`${s.name} logo`} loading="lazy" decoding="async" /></div>
                <div className="story__metrics">
                  {s.metrics.map((m) => (
                    <div key={m.l}><b>{m.v}</b><span>{m.l}</span></div>
                  ))}
                </div>
              </div>
              <div className="story__copy">
                <span aria-hidden="true" style={{ fontSize: 70, lineHeight: 0.6, color: 'var(--blue)', fontWeight: 700 }}>“</span>
                <blockquote>{s.quote}</blockquote>
                <div>
                  <strong style={{ display: 'block', fontSize: 18 }}>{s.name}</strong>
                  <span style={{ color: 'var(--muted)', fontSize: 15 }}>{s.since}</span>
                </div>
                <div className="story__mods">{s.modules.map((m) => <span key={m}>{m}</span>)}</div>
                <a className="link" href={`/works/${s.slug}/`}>Read the story <i>→</i></a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
