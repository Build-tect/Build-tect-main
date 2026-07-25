import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://www.buildtecture.in'

/**
 * Injects a JSON-LD block into <head>. Rendered through Helmet so it lands in
 * the prerendered HTML and crawlers see it without executing JS.
 */
export default function JsonLd({ data }) {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}

/**
 * BreadcrumbList for a detail page. `trail` is ordered from the site root
 * downwards, e.g. [{ name: 'Services', path: '/services' }, { name: 'Renovation' }].
 * The final crumb is the current page and needs no path.
 */
export function breadcrumbs(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      ...(crumb.path ? { item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}` } : {}),
    })),
  }
}

export { SITE_URL }
