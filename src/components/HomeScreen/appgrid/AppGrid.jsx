import { motion } from 'motion/react'
import { apps } from '../apps'

export default function AppGrid({ onOpenApp }) {
    return (
        <div className="grid w-full grid-cols-4 gap-x-3.5 px-3.5">
            {apps.filter(app => !app.dock).map(app => (
                <button key={app.id} type="button" className="group flex flex-col items-center gap-[7px]"
                    onClick={event => {
                        const selection = window.getSelection()
                        if (!selection?.isCollapsed && event.currentTarget.contains(selection?.anchorNode)) return
                        onOpenApp(app.id)
                    }}>
                    <motion.span
                        layoutId={app.layoutId}
                        transition={{ type: 'spring', stiffness: 325, damping: 30 }}
                        className="size-[76px] overflow-hidden rounded-[16px] shadow-sm group-active:scale-95"
                    >
                        <img src={app.icon} alt="" className={`size-full object-cover ${app.scale || ''}`} draggable={false} />
                    </motion.span>
                    <span className="select-text text-[15px] font-medium text-white [text-shadow:0_1px_4px_#000b]">{app.name}</span>
                </button>
            ))}
        </div>
    )
}
