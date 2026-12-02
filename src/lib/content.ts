// Loads the text extracted from the WordPress backup (see tools/extract_content.py).
import industriesJson from '../content/industries.json';
import casesJson from '../content/cases.json';
import postsJson from '../content/posts.json';
import pagesJson from '../content/pages.json';
import productPagesJson from '../content/productPages.json';

export type Block =
  | { t: 'h'; text: string; sub?: string }
  | { t: 'html'; html: string }
  | { t: 'img'; file: string }
  | { t: 'faq'; items: { q: string; a: string }[] }
  | { t: 'btn'; title: string; link: string };

export type IndustryPage = {
  slug: string; pageTitle: string; title: string; subtitle: string; article: Block[];
  features: { title: string; intro: string; items: string[] } | null;
  benefits: { title: string; items: string[] } | null;
  faq: { q: string; a: string }[]; brochure: boolean; image: string | null;
  seoTitle?: string; metaDescription?: string;
};
export type CaseStudy = {
  slug: string; name: string; title: string; article: Block[]; logo: string;
  modules?: string[]; modulesTitle?: string;
  seoTitle?: string; metaDescription?: string; card?: string;
};
export type Post = { slug: string; title: string; date: string; cover: string; blocks: Block[]; categories: string[]; metaDescription?: string };
export type InfoPage = { slug: string; title: string; blocks: Block[] };
export type ProductPage = {
  slug: string; short: string; name: string; h1: string; hero: string;
  blocks: { title: string; text: string; img: string; tint: string }[];
  advTitle: string; advText: string; adv: string[]; modTitle: string;
  mods: { name: string; text: string }[]; faqs: { q: string; a: string }[];
  seoTitle?: string; metaDescription?: string; lead?: string; closingCta?: string;
};

export const industryPages = industriesJson as unknown as Record<string, IndustryPage>;
export const caseStudies = casesJson as unknown as Record<string, CaseStudy>;
export const infoPages = pagesJson as unknown as Record<string, InfoPage>;
export const productPages = productPagesJson as unknown as ProductPage[];

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${monthNames[m - 1]} ${d}, ${y}`;
};

// Newest first; same-day posts keep the order of the original blog list.
const order = [
  'what-is-small-business-erp-software-2', 'global-cloud-based-enterprise-resource-planning-erp', 'a-step-by-step-guide-for-selecting-the-right-erp-crm',
  'erp-software-in-kolkata', 'how-cloud-erp-helps-to-drive-your-business-in-the-battle-of-covid-19', 'why-compacct-erp-is-best-erp-software-in-kolkata',
  'what-compacct-crm-do-for-your-business', 'what-is-cloud-crm', 'the-benefits-of-working-from-the-office', 'the-software-as-a-service-and-cloud-revolution',
  'cloud-based-retail-crm-software', 'what-are-some-major-benefits-of-call-centre-crm', 'roi-of-an-erp-system', 'how-cloud-based-erp-systems-can-help-manufacturing-industries',
];
export const posts: Post[] = Object.values(postsJson as unknown as Record<string, Post>).sort((a, b) => {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  const ia = order.indexOf(a.slug), ib = order.indexOf(b.slug);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

export const stripTags = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const excerpt = (blocks: Block[], n = 155) => {
  const first = blocks.find((b) => b.t === 'html') as { html: string } | undefined;
  const t = first ? stripTags(first.html) : '';
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t;
};
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Turn "<p><strong>Heading</strong></p>" paragraphs (used in legal text) into real headings + a table of contents. */
export function withHeadings(html: string) {
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<p><strong>([^<]{3,80})<\/strong><\/p>/g, (_m, t: string) => {
    const text = t.trim();
    const id = slugify(text);
    toc.push({ id, text });
    return `<h2 id="${id}">${text}</h2>`;
  });
  return { html: out, toc };
}

export const categoriesSummary = () => {
  const map = new Map<string, number>();
  posts.forEach((p) => p.categories.forEach((c) => map.set(c, (map.get(c) ?? 0) + 1)));
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
};
