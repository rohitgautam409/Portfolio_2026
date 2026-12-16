import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, ChevronRight, Hammer, UserRound } from 'lucide-react'
import AppHeader from '../AppHeader'
import { profile } from '../../profile'

function SettingsLabel({ children }) {
    return <h2 className="mb-2 px-5 text-base font-bold uppercase tracking-wide text-[var(--secondary)]">{children}</h2>
}

function SettingLink({ href, icon, label, color, last = false }) {
    return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className={`flex min-h-[70px] items-center gap-4 ${!last ? 'border-b border-[var(--line)]' : ''}`}>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white [&>svg]:h-6 [&>svg]:w-6 ${color}`}>{icon}</span><span className="flex-1 text-[21px]">{label}</span><ChevronRight className="h-5 w-5 text-[var(--secondary)]" />
    </a>
}

function AboutRow({ icon, title, detail, color, last = false }) {
    return <div className={`flex items-center gap-4 py-5 ${!last ? 'border-b border-[var(--line)]' : ''}`}>
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white [&>svg]:h-6 [&>svg]:w-6 ${color}`}>{icon}</span><div className="min-w-0"><p className="text-[21px]">{title}</p><p className="truncate text-lg text-[var(--secondary)]">{detail}</p></div>
    </div>
}

function BrandIcon({ kind }) {
    if (kind === 'linkedin') return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9h3.6v11H3.4zm5.8 0h3.5v1.5h.1a3.9 3.9 0 0 1 3.5-1.9c3.7 0 4.4 2.4 4.4 5.5V20h-3.6v-5.2c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7V20H9.2z" /></svg>
    if (kind === 'x') return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L1.8 2h6.5l4.5 6.7zm-1.1 18h1.7L7.3 3.9H5.5z" /></svg>
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.7 2.6 3.8 1.8.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C18 4.4 19 4.7 19 4.7c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.7 1 .7 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" /></svg>
}

export default function SettingsApp({ onClose, onOpenApp, darkMode, onToggleTheme }) {
    const [hasScrolled, setHasScrolled] = useState(false)

    return (
        <motion.div
            layoutId="settings-app"
            transition={{
                type: 'spring',
                stiffness: 325,
                damping: 30,
            }}
            className="absolute inset-0 z-30 flex h-full w-full select-none flex-col overflow-hidden phone-page rounded-[70px]"
        >
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative flex-1 flex flex-col h-full w-full overflow-hidden"
            >
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none" onScroll={(event) => setHasScrolled(event.currentTarget.scrollTop > 8)}>
                    <AppHeader title="Settings" scrolled={hasScrolled} onClose={onClose} />
                    <div className="px-6 pb-20">
                        <h1 className="mb-5 mt-0 text-[42px] font-semibold tracking-tight">Settings</h1>

                        <button type="button" onClick={() => onOpenApp('about')} className="mb-9 flex w-full text-left items-center gap-4 rounded-[28px] phone-panel p-6">
                            <img src={profile.photo} alt="" className="h-[82px] w-[82px] rounded-full object-cover object-[50%_35%]" />
                            <div className="min-w-0 flex-1"><p className="truncate text-[22px] font-semibold">{profile.name}</p><p className="truncate text-lg text-[var(--secondary)]">Software Engineer</p></div><ChevronRight className="h-6 w-6 shrink-0 text-[var(--secondary)]" />
                        </button>

                        <SettingsLabel>Appearance</SettingsLabel>
                        <div className="mb-8 flex items-center gap-4 rounded-[24px] phone-panel px-5 py-4">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500"><Moon className="h-5 w-5 fill-white text-white" /></span>
                            <span className="flex-1 text-[21px]">Dark mode</span>
                            <button type="button" role="switch" aria-checked={darkMode} aria-label="Dark mode" onClick={onToggleTheme} className={`relative h-[38px] w-16 rounded-full transition-colors ${darkMode ? 'bg-green-500' : 'bg-neutral-600'}`}><span className={`absolute top-[3px] h-8 w-8 rounded-full bg-white transition-all ${darkMode ? 'left-[29px]' : 'left-[3px]'}`} /></button>
                        </div>

                        <SettingsLabel>Elsewhere</SettingsLabel>
                        <div className="mb-8 overflow-hidden rounded-[24px] phone-panel px-5">
                            {profile.linkedin && <SettingLink href={profile.linkedin} icon={<BrandIcon kind="linkedin" />} label="LinkedIn" color="bg-[#0a66c2]" />}
                            {profile.x && <SettingLink href={profile.x} icon={<BrandIcon kind="x" />} label="X" color="bg-black" />}
                            <SettingLink href={profile.github} icon={<BrandIcon kind="github" />} label="GitHub" color="bg-[#303033]" />
                            <button type="button" onClick={() => onOpenApp('email')} className="flex min-h-[70px] w-full items-center gap-4 text-left">
                                <span className="flex h-11 w-11 items-center justify-center"><img src="/Icons/Mail_(iOS).svg" alt="" className="h-11 w-11 object-contain" /></span><span className="flex-1 text-[21px]">Email</span><ChevronRight className="h-5 w-5 text-[var(--secondary)]" />
                            </button>
                        </div>

                        <SettingsLabel>About this site</SettingsLabel>
                        <div className="overflow-hidden rounded-[24px] phone-panel px-5">
                            <AboutRow icon={<Hammer />} title="Built with" detail="React · Three.js · Framer Motion" color="bg-neutral-500" />
                            <AboutRow icon={<UserRound />} title="Designed & built by" detail={profile.name} color="bg-orange-500" last />
                        </div>
                        <p className="px-1 pb-8 pt-4 text-[18px] font-medium leading-relaxed text-[var(--secondary)]">
                            Built as an iOS-style playground. Each app has its own link. Weather data by{' '}
                            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">Open-Meteo</a>.
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}
