import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { site } from '../site.config'

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string }) => void }
  }
}

/**
 * Sends page views to GoatCounter. count.js counts the first page itself when it loads;
 * after that, client-side navigations don't reload the page, so each route change is counted here.
 * count.js ignores localhost, so the dev server doesn't add to the stats.
 */
export function usePageviews() {
  const { pathname } = useLocation()
  const lastCounted = useRef(pathname)

  useEffect(() => {
    if (!site.goatcounter || document.querySelector('script[data-goatcounter]')) return
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://gc.zgo.at/count.js'
    script.dataset.goatcounter = site.goatcounter
    document.head.appendChild(script)
  }, [])

  useEffect(() => {
    if (pathname === lastCounted.current) return
    lastCounted.current = pathname
    window.goatcounter?.count?.({ path: pathname })
  }, [pathname])
}
