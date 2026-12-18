import { useEffect, useState } from 'react'

const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true,
})

function indiaTime() {
    return clock.formatToParts(new Date())
        .filter(part => part.type === 'hour' || part.type === 'minute')
        .map(part => part.value).join(':')
}

export default function StatusBar({ inApp, light, track, onMusic }) {
    const [time, setTime] = useState(indiaTime)

    useEffect(() => {
        let timer
        function sync() {
            clearTimeout(timer)
            setTime(indiaTime())
            timer = setTimeout(sync, 60000 - Date.now() % 60000)
        }
        sync()
        document.addEventListener('visibilitychange', sync)
        return () => {
            clearTimeout(timer)
            document.removeEventListener('visibilitychange', sync)
        }
    }, [])

    return (
        <div className={`pointer-events-none absolute inset-x-0 top-0 z-50 h-[73px] select-none ${light ? 'text-black' : 'text-white'}`}
            style={{ background: inApp ? 'linear-gradient(var(--page) 76%, transparent)' : undefined }}>
            <time aria-label={time + ' India time'} className="absolute top-[25px] left-[44px] w-[76px] text-center text-[20px] leading-[24px] font-semibold tracking-[-0.6px] tabular-nums">
                {time}
            </time>
            {track ? <button type="button" onClick={onMusic} aria-label={'Now playing: ' + track.name} className="pointer-events-auto absolute left-1/2 top-[14px] flex h-[43px] w-[155px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-3">
                {track.cover && <img src={track.cover} alt="" className="h-7 w-7 rounded-md object-cover" />}
                <span aria-hidden="true" className="flex h-5 items-center gap-[3px]">{[0, 1, 2, 3].map(i => <span key={i} className="spotify-bar h-4 w-[3px] rounded-full bg-[#1ed760]" style={{ animationDuration: (0.35 + i * 0.13) + 's', animationDelay: (-i * 0.11) + 's' }} />)}</span>
            </button> : <div aria-hidden="true" className="absolute left-1/2 top-[14px] h-[43px] w-[155px] -translate-x-1/2 rounded-full bg-black" />}
            <svg aria-hidden="true" viewBox="0 0 92 18" className="absolute right-[46px] top-[27px] h-[18px] w-[92px] fill-current">
                <rect x="0" y="11" width="4" height="5" rx="1.2" />
                <rect x="5.6" y="8" width="4" height="8" rx="1.2" />
                <rect x="11.2" y="5" width="4" height="11" rx="1.2" />
                <rect x="16.8" y="2" width="4" height="14" rx="1.2" />
                <path d="M28 6Q38.5 -3.3 49 6L46.3 8.8Q38.5 2 30.7 8.8ZM32.2 10.2Q38.5 4.7 44.8 10.2L42.3 12.8Q38.5 9.6 34.7 12.8ZM36 14.2Q38.5 12 41 14.2L38.5 17Z" />
                <rect x="56.8" y="1.25" width="30" height="15.5" rx="4.7" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".52" />
                <rect x="59" y="3.4" width="25.6" height="11.2" rx="2.7" />
                <path d="M89 5.8Q93.5 9 89 12.2Z" opacity=".6" />
            </svg>
        </div>
    )
}
