import { motion } from 'framer-motion'

function ChevronLeft({ className = 'h-5 w-5' }) {
    return <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
}

export default function SpotifyApp({ onClose, music = { current: null, recent: [] } }) {
    const tracks = music.recent || []
    const lastTrack = music.current || tracks[0]

    return (
        <motion.div layoutId="spotify-app" transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="absolute inset-0 z-30 flex h-full w-full select-none flex-col overflow-hidden rounded-[70px] bg-black text-white">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="relative flex h-full w-full flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#5b2d18] via-[#28140d] to-black">
                <button type="button" onClick={onClose} aria-label="Back" className="absolute left-6 top-[88px] z-20 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/10 text-emerald-400 backdrop-blur-md active:scale-95">
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none px-6 pb-20 pt-[180px]">
                    {lastTrack ? <>
                        {lastTrack.cover && <img src={lastTrack.cover} alt="Album cover" className="mx-auto mb-7 aspect-square w-[278px] rounded-[24px] object-cover shadow-2xl" />}
                        <section className="mb-9 text-center">
                            <p className="mb-1 text-base font-bold uppercase tracking-wider text-white/55">{music.current ? 'Now playing' : 'Last played'}</p>
                            <h1 className="text-[30px] font-bold tracking-tight">{lastTrack.name}</h1>
                            <p className="mt-1 text-xl text-white/70">{lastTrack.artists}</p>
                            <a href={lastTrack.url} target="_blank" rel="noreferrer" className="mx-auto mt-6 inline-flex rounded-full bg-[#1ed760] px-7 py-3 font-semibold text-black transition hover:bg-[#3be477]">Open in Spotify</a>
                        </section>
                        <h2 className="mb-3 text-base font-bold uppercase tracking-wide text-white/55">Recently played</h2>
                        <div className="rounded-2xl bg-white/[0.08] px-4 py-1 backdrop-blur-md">
                            {tracks.map((item, index) => <a key={`${item.id}-${index}`} href={item.url} target="_blank" rel="noreferrer" className={`block py-3 ${index < tracks.length - 1 ? 'border-b border-white/[0.06]' : ''}`}>
                                <div className="truncate text-[20px] font-medium">{item.name}</div>
                                <div className="mt-0.5 truncate text-[17px] text-white/60">{item.artists}</div>
                            </a>)}
                        </div>
                    </> : <div className="flex min-h-[540px] flex-col items-center justify-center text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-black/25">
                            <img src="/Icons/spotify.png" alt="" className="h-12 w-12" />
                        </div>
                        <h1 className="text-[28px] font-bold">Rohit’s music</h1>
                        <p className="mt-2 text-lg text-white/70">{music.loading ? 'Loading…' : music.unavailable ? 'Listening history is unavailable.' : 'No recent tracks shared yet.'}</p>
                        <a className="mt-6 rounded-full bg-[#1ed760] px-7 py-3 font-semibold text-black" href="https://open.spotify.com/" target="_blank" rel="noreferrer">Open Spotify</a>
                    </div>}
                </div>
            </motion.div>
        </motion.div>
    )
}
