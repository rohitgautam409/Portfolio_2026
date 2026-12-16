import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Cloud, CloudFog, CloudRain, CloudSun, Moon, Navigation, Snowflake, Sun, Zap } from 'lucide-react'

const endpoint = 'https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1'

function conditions(code, day) {
    if (code === 0) return [day ? Sun : Moon, 'Clear']
    if (code <= 2) return [day ? CloudSun : Cloud, 'Partly cloudy']
    if (code === 3) return [Cloud, 'Cloudy']
    if (code <= 48) return [CloudFog, 'Fog']
    if (code >= 95) return [Zap, 'Thunderstorms']
    if ((code >= 71 && code <= 77) || code >= 85) return [Snowflake, 'Snow']
    return [CloudRain, code < 60 ? 'Drizzle' : 'Rain']
}

export default function WeatherWidget() {
    const [weather, setWeather] = useState(null)
    useEffect(() => {
        const controller = new AbortController()
        async function update() {
            try {
                const response = await fetch(endpoint, { signal: controller.signal })
                if (!response.ok) return
                const { current, daily } = await response.json()
                const values = [current.temperature_2m, daily.temperature_2m_max[0], daily.temperature_2m_min[0]]
                if (!values.every(Number.isFinite)) return
                const [temp, high, low] = values.map(Math.round)
                setWeather({ temp, high, low, code: current.weather_code, day: current.is_day })
            } catch {
                // The forecast link is still available offline or when the provider is unavailable.
            }
        }
        update()
        const interval = setInterval(update, 900000)
        return () => {
            controller.abort()
            clearInterval(interval)
        }
    }, [])

    const [Icon, label] = weather ? conditions(weather.code, weather.day) : [CloudSun, 'View forecast']
    return (
        <motion.a href="https://www.google.com/search?q=weather+new+delhi" target="_blank" rel="noreferrer"
            aria-label="New Delhi forecast by Open-Meteo" title="Weather by Open-Meteo"
            whileTap={{ scale: 0.95 }} className="flex flex-col items-center gap-2.5">
            <div className={`flex size-[210px] flex-col justify-between rounded-[33px] bg-linear-to-br p-4 text-white shadow-lg ${weather?.day === 0 ? 'from-[#263956] to-[#546e91]' : 'from-[#648aaf] to-[#9eb6cb]'}`}>
                <div>
                    <div className="flex items-center gap-1 text-[19px] font-semibold leading-tight">New Delhi <Navigation size={14} fill="currentColor" /></div>
                    <div className="-ml-[0.045em] mt-0.5 text-left text-[70px] tracking-tight font-extralight leading-none">
                        {weather ? <>{weather.temp}<span className="align-top text-[44px]">°</span></> : '—'}
                    </div>
                </div>
                <div className="text-[16px] font-medium leading-snug">
                    <Icon size={23} className="mb-1" />
                    <div>{label}</div>
                    <div>{weather ? 'H:' + weather.high + '° L:' + weather.low + '°' : 'Open-Meteo ↗'}</div>
                </div>
            </div>
            <span className="text-[16px] font-medium text-white drop-shadow-md">Weather</span>
        </motion.a>
    )
}
