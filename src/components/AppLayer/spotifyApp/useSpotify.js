import { useEffect, useState } from 'react'
export default function useSpotify() {
  const [music, setMusic] = useState({ current: null, recent: [], unavailable: false, loading: true })
  useEffect(() => {
    let controller, timer, closed = false
    async function load() {
      clearTimeout(timer)
      controller?.abort()
      if (closed || document.hidden) return
      const request = new AbortController()
      controller = request
      try {
        const res = await fetch('/api/spotify', { signal: request.signal, cache: 'no-store' })
        if (!res.ok) throw new Error('Feed unavailable')
        const data = await res.json()
        if (!closed && !request.signal.aborted) setMusic({ ...data, loading: false })
      } catch {
        if (!closed && !request.signal.aborted) setMusic({ current: null, recent: [], unavailable: true, loading: false })
      } finally {
        if (!closed && !request.signal.aborted && !document.hidden) timer = setTimeout(load, 10000)
      }
    }
    load()
    document.addEventListener('visibilitychange', load)
    return () => { closed = true; clearTimeout(timer); controller?.abort(); document.removeEventListener('visibilitychange', load) }
  }, [])
  return music
}
