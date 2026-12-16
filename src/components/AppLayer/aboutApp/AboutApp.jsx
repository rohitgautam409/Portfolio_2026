import { useState } from 'react'
import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import AppHeader from '../AppHeader'
import { profile } from '../../profile'
import { apps } from '../../HomeScreen/apps'

export default function AboutApp({ onClose, onOpenApp }) {
    const [scrolled, setScrolled] = useState(false)
    return (
        <motion.div layoutId="about-app" transition={{ type: 'spring', stiffness: 325, damping: 30 }}
            className="phone-page absolute inset-0 z-30 overflow-y-auto rounded-[70px] scrollbar-none"
            onScroll={event => setScrolled(event.currentTarget.scrollTop > 8)}>
            <AppHeader title="About" scrolled={scrolled} onClose={onClose} />
            <div className="px-6 pb-24">
                <h1 className="text-[42px] font-semibold tracking-tight">About</h1>
                <div className="my-7 flex items-center gap-5">
                    <img src={profile.photo} alt="" className="size-[104px] rounded-full object-cover object-[50%_35%]" />
                    <div>
                        <h2 className="text-[30px] font-semibold tracking-tight">{profile.name}</h2>
                        <p className="text-[21px]">{profile.role}</p>
                        <p className="text-lg text-[var(--secondary)]">{profile.city}</p>
                    </div>
                </div>
                <p className="text-[21px] leading-relaxed">I build interactive websites with React and Three.js. For this portfolio, I wanted you to be able to turn the phone in 3D and still tap the apps on its screen.</p>
                <div className="phone-panel mt-8 divide-y divide-[var(--line)] overflow-hidden rounded-[26px]">
                    {['notes', 'photos', 'filestorage', 'email'].map(id => {
                        const app = apps.find(item => item.id === id)
                        return (
                            <button key={id} type="button" onClick={() => onOpenApp(id)} className="flex w-full items-center gap-4 px-5 py-4 text-left active:bg-neutral-500/20">
                                <img alt="" src={app.icon} className="size-11 rounded-xl" />
                                <span className="flex-1 text-[21px]">{id === 'filestorage' ? 'Résumé' : app.name}</span>
                                <ChevronRight size={20} className="text-[var(--secondary)]" />
                            </button>
                        )
                    })}
                </div>
                <a className="mt-7 block text-center text-xl font-medium text-blue-400" href={profile.github} target="_blank" rel="noreferrer">View my GitHub ↗</a>
            </div>
        </motion.div>
    )
}
