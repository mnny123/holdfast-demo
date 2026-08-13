import { useEffect } from 'react'

/**
 * Gives every route a unique document title and meta description. Also keeps
 * the Open Graph and Twitter tags in sync so shared links look right.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
    const targets = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
    ]
    for (const [selector, content] of targets) {
      document.querySelector(selector)?.setAttribute('content', content)
    }
  }, [title, description])
}
