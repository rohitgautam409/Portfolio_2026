import { createServer } from 'node:http'
import { randomBytes, createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { CLIENT_ID, REDIRECT_URI, exchange } from '../server/spotify.js'
const verifier = randomBytes(64).toString('base64url')
const state = randomBytes(32).toString('base64url')
const challenge = createHash('sha256').update(verifier).digest('base64url')
const params = new URLSearchParams({ client_id: CLIENT_ID, response_type: 'code', redirect_uri: REDIRECT_URI, scope: 'user-read-currently-playing user-read-recently-played', state, code_challenge_method: 'S256', code_challenge: challenge })
const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI)
  if (url.pathname === '/') { res.writeHead(302, { Location: 'https://accounts.spotify.com/authorize?' + params }); return res.end() }
  if (url.pathname !== '/callback') { res.statusCode = 404; return res.end() }
  if (url.searchParams.get('state') !== state || !url.searchParams.get('code')) { res.statusCode = 400; return res.end('Authorization failed. Restart the helper and try again.') }
  try {
    const data = await exchange({ grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: REDIRECT_URI, code_verifier: verifier })
    if (!data.refresh_token) throw new Error('No refresh token')
    const file = new URL('../.env.local', import.meta.url)
    let previous = ''
    try { previous = await readFile(file, 'utf8') } catch (error) { if (error.code !== 'ENOENT') throw error }
    const updated = previous.split(/\r?\n/).filter(line => !/^\s*SPOTIFY_REFRESH_TOKEN\s*=/.test(line)).join('\n').trimEnd()
    await writeFile(file, (updated ? updated + '\n' : '') + 'SPOTIFY_REFRESH_TOKEN=' + data.refresh_token + '\n', { mode: 0o600 })
    res.end('Spotify connected. You can close this tab and start Vite.')
    console.log('Spotify refresh token saved privately in .env.local.')
    server.close()
  } catch (error) { res.statusCode = 500; res.end('Connection failed. Check terminal and restart the helper.'); console.error(error.message); server.close(); process.exitCode = 1 }
})
server.on('error', error => { console.error(error.message); process.exitCode = 1 })
server.listen(8888, '127.0.0.1', () => console.log('Open http://127.0.0.1:8888/ to connect Spotify.'))
