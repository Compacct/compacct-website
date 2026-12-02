import { useState } from 'preact/hooks';

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className={`faq__item${on ? ' is-on' : ''}`}>
            <h3 style={{ fontSize: 'inherit' }}>
              <button type="button" className="faq__q" aria-expanded={on} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                <span>{f.q}</span>
                <i aria-hidden="true">+</i>
              </button>
            </h3>
            <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div><div className="prose" dangerouslySetInnerHTML={{ __html: f.a.startsWith('<') ? f.a : `<p>${f.a}</p>` }} /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
