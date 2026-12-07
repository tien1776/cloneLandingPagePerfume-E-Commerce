import { useEffect, useState } from 'react'

// Minimal history-API router: three pages, no dependency.
export function useRoute() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const sync = () => setPath(window.location.pathname)

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a')
      if (!link || link.target || link.hasAttribute('download')) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin) return
      // Same page + anchor: let the browser scroll.
      if (url.pathname === window.location.pathname && url.hash) return
      event.preventDefault()
      if (url.pathname === window.location.pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      window.history.pushState({}, '', url.pathname + url.hash)
      window.dispatchEvent(new Event('routechange'))
    }

    window.addEventListener('popstate', sync)
    window.addEventListener('routechange', sync)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('routechange', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return path
}
