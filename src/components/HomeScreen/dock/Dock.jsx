import { motion } from 'motion/react'
import { apps } from '../apps'

export default function Dock({ onOpenApp }) {
    return (
        <div className="flex h-[114px] w-full items-center justify-between rounded-[39px] phone-glass home-glass px-[17px] shadow-[inset_0_1px_1px_#ffffff30,0_8px_24px_#0002] backdrop-blur-xl backdrop-saturate-150">
            {apps.filter(app => app.dock).map(app => (
                <motion.button key={app.id} type="button" layoutId={app.layoutId}
                    aria-label={app.name} onClick={() => onOpenApp(app.id)}
                    transition={{ type: 'spring', stiffness: 325, damping: 30 }}
                    className="size-[76px] overflow-hidden rounded-[16px] bg-white shadow-sm active:scale-95">
                    <img src={app.icon} alt="" draggable={false} className={`size-full object-cover ${app.scale || ''}`} />
                </motion.button>
            ))}
        </div>
    )
}
