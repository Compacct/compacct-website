import { useEffect, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

type Post = { slug: string; title: string; label: string; date: string };

function perView() {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(max-width: 640px)').matches) return 1;
  if (window.matchMedia('(max-width: 980px)').matches) return 2;
  return 3;
}

export default function BlogSlider(props: { posts: Post[] } & Partial<Record<'c0' | 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6' | 'c7', ComponentChildren>>) {
  const { posts } = props;
  const [per, setPer] = useState(3);
  const [i, setI] = useState(0);
  useEffect(() => {
    const update = () => { setPer(perView()); setI(0); };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const last = Math.max(0, posts.length - per);
  const go = (d: number) => setI((i + d + last + 1) % (last + 1));
  return (
    <div>
      <div className="slider-head">
        <h2 className="h2">Insights &amp; Resources</h2>
        <button type="button" className="round" aria-label="Previous blogs" onClick={() => go(-1)}>←</button>
        <button type="button" className="round round--solid" aria-label="Next blogs" onClick={() => go(1)}>→</button>
      </div>
      <div className="slider" style={{ ['--per' as string]: per }}>
        <div className="slider__track" style={{ ['--i' as string]: i }}>
          {posts.map((p, k) => (
            <a key={p.slug} className="card slider__card" href={`/${p.slug}/`}>
              {props[`c${k}` as 'c0']}
              <div>
                <time dateTime={p.date}>{p.label}</time>
                <h3>{p.title}</h3>
                <span className="link">Read more <i>→</i></span>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="dots" aria-hidden="true">
        {Array.from({ length: last + 1 }, (_, k) => <span key={k} className={k === i ? 'on' : ''} />)}
      </div>
    </div>
  );
}
