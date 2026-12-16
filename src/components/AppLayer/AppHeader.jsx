import { ChevronLeft } from 'lucide-react'

export default function AppHeader({ title, onClose, scrolled, action, accent = 'text-blue-400' }) {
    return (
        <div className="sticky top-20 z-20 mt-20 grid grid-cols-[56px_1fr_56px] items-center justify-items-center px-6 py-2">
            <button type="button" aria-label="Back" onClick={onClose}
                className={`rounded-full bg-neutral-300/20 p-4 backdrop-blur-md transition-transform active:scale-95 ${accent}`}>
                <ChevronLeft className="size-6" strokeWidth={2.5} />
            </button>
            <div>
                {scrolled && <div className="rounded-full border border-white/40 bg-neutral-300/10 px-6 py-2 text-center text-[20px] font-semibold backdrop-blur-md">{title}</div>}
            </div>
            {action}
        </div>
    )
}
