import React, { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID
const REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI || 'http://127.0.0.1:5173'
const localPreview = import.meta.env.DEV && ['127.0.0.1', 'localhost'].includes(location.hostname)
const SCOPES = 'user-read-recently-played'
const TOKEN_KEY = 'spotify_access_token'
const EXPIRY_KEY = 'spotify_token_expiry'

function ChevronLeft({ className = 'h-5 w-5' }) {
    return <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
}

function randomString(length) {
    const bytes = crypto.getRandomValues(new Uint8Array(length))
    return Array.from(bytes, byte => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'[byte % 66]).join('')
}

async function createChallenge(verifier) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))
    return btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export default function SpotifyApp({ onClose }) {
    const [tracks, setTracks] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [connected, setConnected] = useState(false)

    const loadTracks = useCallback(async (token) => {
        setLoading(true)
        setError('')
        try {
            const response = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=20', {
                headers: { Authorization: `Bearer ${token}` },
            })
            if (!response.ok) throw new Error(response.status === 401 ? 'Spotify session expired. Connect again to refresh your listening history.' : `Spotify could not load listening history (${response.status}).`)
            const data = await response.json()
            const unique = [...new Map((data.items || []).map(item => [item.track.id, item])).values()]
            setTracks(unique)
            setConnected(true)
        } catch (err) {
            setError(err.message)
            if (err.message.includes('session expired')) {
                localStorage.removeItem(TOKEN_KEY)
                localStorage.removeItem(EXPIRY_KEY)
                setConnected(false)
            }
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        if (!localPreview) return
        const params = new URLSearchParams(window.location.search)
        const code = params.get('code')
        const returnedState = params.get('state')
        const authError = params.get('error')
        if (code || authError) {
            window.history.replaceState(null, '', window.location.pathname + '#spotify')
            if (authError) {
                setError(`Spotify authorization was ${authError}.`)
                sessionStorage.removeItem('spotify_code_verifier')
                sessionStorage.removeItem('spotify_auth_state')
                return
            }
            const verifier = sessionStorage.getItem('spotify_code_verifier')
            const expectedState = sessionStorage.getItem('spotify_auth_state')
            sessionStorage.removeItem('spotify_code_verifier')
            sessionStorage.removeItem('spotify_auth_state')
            if (!CLIENT_ID || !verifier || !expectedState || returnedState !== expectedState) {
                setError('Could not verify Spotify sign-in. Please connect again.')
                return
            }
            const body = new URLSearchParams({ client_id: CLIENT_ID, grant_type: 'authorization_code', code, redirect_uri: REDIRECT_URI, code_verifier: verifier })
            fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
                .then(async response => {
                    if (!response.ok) throw new Error('Spotify could not complete sign-in. Check the Client ID and registered redirect URI.')
                    return response.json()
                })
                .then(data => {
                    localStorage.setItem(TOKEN_KEY, data.access_token)
                    localStorage.setItem(EXPIRY_KEY, String(Date.now() + data.expires_in * 1000))
                    loadTracks(data.access_token)
                })
                .catch(err => setError(err.message))
            return
        }

        const token = localStorage.getItem(TOKEN_KEY)
        const expiry = Number(localStorage.getItem(EXPIRY_KEY) || 0)
        if (token && expiry > Date.now()) loadTracks(token)
        else if (token) {
            localStorage.removeItem(TOKEN_KEY)
            localStorage.removeItem(EXPIRY_KEY)
        }
    }, [loadTracks])

    const connectSpotify = async () => {
        if (!CLIENT_ID) {
            setError('Spotify Client ID is missing. Add VITE_SPOTIFY_CLIENT_ID to .env.local, then restart the dev server.')
            return
        }
        if (window.location.origin !== new URL(REDIRECT_URI).origin) {
            window.location.assign(REDIRECT_URI + '/#spotify')
            return
        }
        const verifier = randomString(64)
        const state = randomString(32)
        sessionStorage.setItem('spotify_code_verifier', verifier)
        sessionStorage.setItem('spotify_auth_state', state)
        const challenge = await createChallenge(verifier)
        const query = new URLSearchParams({ client_id: CLIENT_ID, response_type: 'code', redirect_uri: REDIRECT_URI, scope: SCOPES, state, code_challenge_method: 'S256', code_challenge: challenge })
        window.location.assign(`https://accounts.spotify.com/authorize?${query}`)
    }

    const lastTrack = tracks[0]?.track

    return (
        <motion.div layoutId="spotify-app" transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="absolute inset-0 z-30 flex h-full w-full select-none flex-col overflow-hidden rounded-[70px] bg-black text-white">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="relative flex h-full w-full flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#5b2d18] via-[#28140d] to-black">
                <button type="button" onClick={onClose} aria-label="Back" className="absolute left-6 top-[88px] z-20 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/10 text-emerald-400 backdrop-blur-md active:scale-95">
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none px-6 pb-20 pt-[180px]">
                    {lastTrack ? <>
                        <img src={lastTrack.album.images?.[0]?.url} alt={`${lastTrack.album.name} album cover`} className="mx-auto mb-7 aspect-square w-[278px] rounded-[24px] object-cover shadow-2xl" />
                        <section className="mb-9 text-center">
                            <p className="mb-1 text-base font-bold uppercase tracking-wider text-white/55">Last played</p>
                            <h1 className="text-[30px] font-bold tracking-tight">{lastTrack.name}</h1>
                            <p className="mt-1 text-xl text-white/70">{lastTrack.artists.map(artist => artist.name).join(', ')}</p>
                            <a href={lastTrack.external_urls.spotify} target="_blank" rel="noreferrer" className="mx-auto mt-6 inline-flex rounded-full bg-[#1ed760] px-7 py-3 font-semibold text-black transition hover:bg-[#3be477]">Open in Spotify</a>
                        </section>
                        <h2 className="mb-3 text-base font-bold uppercase tracking-wide text-white/55">Recently played</h2>
                        <div className="rounded-2xl bg-white/[0.08] px-4 py-1 backdrop-blur-md">
                            {tracks.map((item, index) => <a key={`${item.track.id}-${item.played_at}`} href={item.track.external_urls.spotify} target="_blank" rel="noreferrer" className={`block py-3 ${index < tracks.length - 1 ? 'border-b border-white/[0.06]' : ''}`}>
                                <div className="truncate text-[20px] font-medium">{item.track.name}</div>
                                <div className="mt-0.5 truncate text-[17px] text-white/60">{item.track.artists.map(artist => artist.name).join(', ')}</div>
                            </a>)}
                        </div>
                    </> : <div className="flex min-h-[540px] flex-col items-center justify-center text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-black/25">
                            <img src="/Icons/spotify.png" alt="" className="h-12 w-12" />
                        </div>
                        {localPreview ? <>
                        <h1 className="text-[28px] font-bold">Your listening history</h1>
                        <p className="mt-2 max-w-[270px] text-sm text-white/65">Connect Spotify to see your last played song and recent tracks.</p>
                        <button type="button" onClick={connectSpotify} disabled={loading} className="mt-6 rounded-full bg-[#1ed760] px-7 py-3 font-semibold text-black transition hover:bg-[#3be477] disabled:opacity-60">{loading ? 'Connecting…' : 'Connect Spotify'}</button>
                        </> : <>
                            <h1 className="text-[28px] font-bold">Rohit’s music</h1>
                            <p className="mt-2 text-lg text-white/70">No recent tracks shared yet.</p>
                            <a className="mt-6 rounded-full bg-[#1ed760] px-7 py-3 text-lg font-semibold text-black" href="https://open.spotify.com/" target="_blank" rel="noreferrer">Open Spotify</a>
                        </>}
                        {error && <p role="alert" className="mt-5 max-w-[290px] text-sm text-red-200">{error}</p>}
                    </div>}
                    {lastTrack && error && <p role="alert" className="mt-4 text-center text-sm text-red-200">{error}</p>}
                    {lastTrack && loading && <p className="mt-4 text-center text-xs text-white/50">Refreshing listening history…</p>}
                    {connected && <button type="button" onClick={() => { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(EXPIRY_KEY); setTracks([]); setConnected(false) }} className="mx-auto mt-6 block text-xs text-white/40 underline">Disconnect Spotify</button>}
                </div>
            </motion.div>
        </motion.div>
    )
}
