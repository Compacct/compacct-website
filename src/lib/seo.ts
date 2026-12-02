import { site } from '../data/site';

/** schema.org BreadcrumbList for an inner page ("Home" is added first). */
export function breadcrumbLd(crumbs: { label: string; href?: string }[], currentPath: string) {
  const items = [{ label: 'Home', href: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(i === items.length - 1 ? currentPath : (c.href ?? currentPath), site.url).toString(),
    })),
  };
}
