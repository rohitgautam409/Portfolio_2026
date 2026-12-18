export const CLIENT_ID = 'b77933af4c304947a4d6d5c9c74884a3'
export const REDIRECT_URI = 'http://127.0.0.1:8888/callback'
export async function exchange(params) {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: CLIENT_ID, ...params }),
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error('Spotify token request failed: ' + response.status)
  return response.json()
}
function song(track) {
  if (!track?.id || !track.external_urls?.spotify) return null
  return { id: track.id, name: track.name, artists: (track.artists || []).map(a => a.name).join(', '), cover: track.album?.images?.[0]?.url || null, url: track.external_urls.spotify }
}
export function createFeed(refreshToken) {
  let token, expires = 0, cache, cachedAt = 0, pending
  async function getToken() {
    if (token && Date.now() < expires) return token
    const data = await exchange({ grant_type: 'refresh_token', refresh_token: refreshToken })
    refreshToken = data.refresh_token || refreshToken
    token = data.access_token
    expires = Date.now() + Math.max(0, data.expires_in - 60) * 1000
    return token
  }
  async function read() {
    const access = await getToken()
    async function request(path) {
      const res = await fetch('https://api.spotify.com/v1/me/player/' + path, { headers: { Authorization: 'Bearer ' + access }, signal: AbortSignal.timeout(10000) })
      if (res.status === 204) return null
      if (res.status === 401) expires = 0
      if (!res.ok) throw new Error('Spotify API: ' + res.status)
      return res.json()
    }
    const [current, recent] = await Promise.all([request('currently-playing'), request('recently-played?limit=5')])
    return { current: current?.is_playing ? song(current.item) : null, recent: (recent?.items || []).map(i => song(i.track)).filter(Boolean), unavailable: false }
  }
  return async function feed(req, res) {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    if (req.method !== 'GET') { res.statusCode = 405; res.setHeader('Allow', 'GET'); return res.end(JSON.stringify({ error: 'Method not allowed' })) }
    if (!refreshToken) return res.end(JSON.stringify({ current: null, recent: [], unavailable: true }))
    try {
      if (!cache || Date.now() - cachedAt >= 10000) {
        pending ||= read().then(data => { cache = data; cachedAt = Date.now() }).finally(() => { pending = null })
        await pending
      }
      res.end(JSON.stringify(cache))
    } catch {
      res.end(JSON.stringify({ current: null, recent: [], unavailable: true }))
    }
  }
}
