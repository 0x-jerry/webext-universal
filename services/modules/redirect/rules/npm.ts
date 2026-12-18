import type { RedirectRule } from '../types'

export const npmRules: RedirectRule[] = [
  {
    name: 'Canonicalize npmx search URL',
    match(url) {
      return (
        url.protocol === 'https:' &&
        url.hostname === 'npmx.dev' &&
        url.pathname === '/search'
      )
    },
    buildTarget(url) {
      const q = url.searchParams.get('q')
      if (!q) {
        return null
      }

      return `https://npmx.dev/search?q=${encodeURIComponent(q)}`
    },
  },
  {
    name: 'Redirect npmjs package to npmx',
    match(url) {
      return (
        url.protocol === 'https:' &&
        url.hostname === 'www.npmjs.com' &&
        url.pathname.startsWith('/package/')
      )
    },
    buildTarget(url) {
      if (url.pathname === '/package/') {
        return null
      }

      return `https://npmx.dev${url.pathname}${url.search}${url.hash}`
    },
  },
]
