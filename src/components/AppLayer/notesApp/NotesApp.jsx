import { useState } from 'react'
import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import AppHeader from '../AppHeader'

const originals = [
    { title: 'Keeping the screen on the phone', body: 'The phone is a Three.js model, but the screen is a React page. On every frame I project the camera and screen positions into CSS transforms. That keeps the buttons aligned as the phone turns.' },
    { title: 'My frontend toolkit', body: 'I use React for the app screens, Tailwind CSS for layout, React Three Fiber for the 3D scene and Motion to animate the icons as they open.' },
    { title: 'Taps and drags', body: 'Drag outside the screen to rotate the phone. Starting a gesture inside the screen leaves it free to scroll through photos or read the résumé.' },
    { title: 'Making the phone feel responsive', body: 'The model eases back into place when you release it. The app icons use a spring so opening and closing an app feels connected to the home screen.' },
]

export default function NotesApp({ onClose }) {
    const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('portfolio-notes') || 'null') || originals)
    const [query, setQuery] = useState('')
    const [editing, setEditing] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const matches = notes.map((note, index) => ({ ...note, index }))
        .filter(note => (note.title + ' ' + note.body).toLowerCase().includes(query.trim().toLowerCase()))

    function toggleEdit() {
        if (editing) localStorage.setItem('portfolio-notes', JSON.stringify(notes))
        setQuery('')
        setEditing(!editing)
    }

    return (
        <motion.div layoutId="notes-app" transition={{ type: 'spring', stiffness: 325, damping: 30 }}
            className="phone-page absolute inset-0 z-30 overflow-y-auto rounded-[70px] scrollbar-none"
            onScroll={event => setScrolled(event.currentTarget.scrollTop > 8)}>
            <AppHeader title="Notes" onClose={onClose} scrolled={scrolled} accent="text-amber-400"
                action={<button type="button" className="text-xl font-semibold text-amber-400" onClick={toggleEdit}>{editing ? 'Done' : 'Edit'}</button>} />
            <div className="px-6 pb-24">
                <h1 className="mb-5 text-[42px] font-semibold tracking-tight">Notes</h1>
                {editing ? <p className="text-lg text-[var(--secondary)]">Tap Done to save changes in this browser.</p> :
                    <label className="phone-panel flex items-center gap-3 rounded-2xl px-4 py-3">
                        <Search size={22} />
                        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                            aria-label="Search notes" placeholder="Search notes" className="min-w-0 flex-1 text-xl" />
                    </label>}
                {['Pinned', 'More notes'].map((heading, group) => {
                    const items = matches.filter(note => group === 0 ? note.index < 2 : note.index >= 2)
                    return items.length > 0 && (
                        <section key={heading}>
                            <h2 className="mt-7 mb-3 px-3 text-base font-semibold text-[var(--secondary)] uppercase">{heading}</h2>
                            <div className="phone-panel divide-y divide-[var(--line)] rounded-[26px] px-5">
                                {items.map(({ title, body, index }) => (
                                    <article key={index} className="py-5">
                                        <h3 className="mb-2 text-[22px] font-semibold">{title}</h3>
                                        {editing ? (
                                            <textarea aria-label={title} rows={6} className="w-full text-lg" value={body}
                                                onChange={event => setNotes(notes.map((note, i) => i === index ? { ...note, body: event.target.value } : note))} />
                                        ) : <p className="text-lg leading-relaxed whitespace-pre-wrap text-[var(--secondary)]">{body}</p>}
                                    </article>
                                ))}
                            </div>
                        </section>
                    )
                })}
                {!matches.length && <p className="mt-12 text-center text-xl text-[var(--secondary)]">No matching notes</p>}
            </div>
        </motion.div>
    )
}
