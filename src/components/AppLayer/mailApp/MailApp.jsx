import { useState } from 'react'
import { motion } from 'motion/react'
import AppHeader from '../AppHeader'
import { profile } from '../../profile'

export default function MailApp({ onClose }) {
    const [scrolled, setScrolled] = useState(false)
    const [status, setStatus] = useState('')

    async function compose(event) {
        event.preventDefault()
        const fields = new FormData(event.currentTarget)
        const body = fields.get('message').trim() + '\n\n' + fields.get('name').trim() + '\n' + fields.get('email')
        if (profile.email) {
            window.location.href = 'mailto:' + profile.email + '?subject=Portfolio%20enquiry&body=' + encodeURIComponent(body)
            return
        }
        try {
            await navigator.clipboard.writeText(body)
            setStatus('Draft copied. No message has been sent.')
        } catch {
            setStatus('Select the message and copy it manually.')
        }
    }

    return (
        <motion.div layoutId="mail-app" transition={{ type: 'spring', stiffness: 325, damping: 30 }}
            className="phone-page absolute inset-0 z-30 overflow-y-auto rounded-[70px] scrollbar-none"
            onScroll={event => setScrolled(event.currentTarget.scrollTop > 8)}>
            <AppHeader title="New Message" onClose={onClose} scrolled={scrolled} accent="text-[#e8734a]" />
            <form className="space-y-5 px-6 pb-24 text-[21px]" onSubmit={compose} onChange={() => setStatus('')}>
                <h1 className="text-[42px] font-semibold tracking-tight">New Message</h1>
                <div className="phone-panel divide-y divide-[var(--line)] rounded-[26px] px-5">
                    <div className="flex py-4"><span className="w-24 text-[var(--secondary)]">To</span>{profile.name}</div>
                    {['name', 'email'].map(key => (
                        <label key={key} className="flex py-4">
                            <span className="w-24 capitalize text-[var(--secondary)]">{key}</span>
                            <input type={key === 'email' ? 'email' : 'text'} name={key} required autoComplete={key}
                                className="min-w-0 flex-1" placeholder={'Your ' + key} />
                        </label>
                    ))}
                </div>
                <textarea required name="message" aria-label="Message" placeholder="Write your message…" className="phone-panel h-64 w-full resize-none rounded-[26px] p-5" />
                <button type="submit" className="w-full rounded-[26px] bg-[#d65b34] py-4 font-semibold text-white active:opacity-80">
                    {profile.email ? 'Open in email app' : 'Copy draft'}
                </button>
                <p role="status" className="text-center text-lg text-[var(--secondary)]">
                    {status || (!profile.email && 'Email delivery is unavailable. You can copy your draft or visit my GitHub profile.')}
                </p>
                <a href={profile.github} target="_blank" rel="noreferrer" className="block text-center text-blue-400">GitHub ↗</a>
            </form>
        </motion.div>
    )
}
