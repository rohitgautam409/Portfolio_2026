import React, { useState } from 'react'
import { motion } from 'framer-motion'

import AppHeader from '../AppHeader'
import { apps } from '../../HomeScreen/apps'

const listings = apps.filter(app => app.id !== 'appstore')

export default function AppStoreApp({ onClose, onOpenApp }) {
    const [all, setAll] = useState(false)
    const [hasScrolled, setHasScrolled] = useState(false)
    return (
        <motion.div
            layoutId="appstore-app"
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
                className="flex-1 flex flex-col h-full w-full overflow-hidden"
            >
                <div className="relative flex-1 overflow-y-auto overflow-x-hidden scrollbar-none" onScroll={(event) => setHasScrolled(event.currentTarget.scrollTop > 8)}>
                    <AppHeader title="App Store" scrolled={hasScrolled} onClose={onClose} />
                    <div className="space-y-7 px-6 pb-24">
                        <h1 className="text-[42px] font-semibold tracking-tight">App Store</h1>
                        <div className="rounded-3xl bg-gradient-to-tr from-blue-900 via-indigo-950 to-neutral-900 p-7 border border-blue-500/20 shadow-xl shadow-blue-950/40">
                            <span className="text-sm font-bold uppercase tracking-wider text-blue-300">Featured Showcase</span>
                            <h3 className="text-2xl font-bold text-white mt-2 mb-3">Rohit’s 3D portfolio</h3>
                            <p className="text-lg text-white/80 leading-relaxed mb-5">
                                How does a web page stay attached to a rotating phone? Read my notes on building this screen.
                            </p>
                            <button type="button" onClick={() => onOpenApp('notes')} className="px-6 py-3 rounded-full bg-white text-black font-bold text-sm uppercase tracking-wider shadow-md hover:bg-white/90 active:scale-95 transition-all">
                                Read notes
                            </button>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-2xl font-bold">{all ? 'All Apps' : 'Featured Apps'}</h3>
                                <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="text-lg font-medium text-blue-400">{all ? 'Show Less' : 'See All'}</button>
                            </div>
                            <div className="phone-panel divide-y divide-[var(--line)] rounded-[26px] px-4">
                                {(all ? listings : listings.slice(0, 3)).map(app => (
                                    <button type="button" key={app.id} onClick={() => onOpenApp(app.id)}
                                        className="flex w-full items-center gap-4 py-4 text-left active:opacity-70">
                                        <span className="size-16 overflow-hidden rounded-[15px]">
                                            <img src={app.icon} alt="" className={`size-full object-cover ${app.scale || ''}`} />
                                        </span>
                                        <span className="flex-1">
                                            <span className="block text-[21px] font-semibold">{app.name}</span>
                                            <span className="text-base text-[var(--secondary)]">{app.detail}</span>
                                        </span>
                                        <span className="rounded-full bg-neutral-500/20 px-5 py-2 font-bold text-blue-400">OPEN</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}
