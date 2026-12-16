import { motion } from 'motion/react'
import { profile } from '../../profile'

const pattern = [
    4, 0, 0, 0, 3, 4, 0,
    3, 4, 4, 0, 1, 4, 3,
    1, 4, 4, 4, 3, 4, 4,
    3, 4, 0, 0, 3, 1, 0,
    4, 4, 0, 0, 4, 4, 0,
    4, 0, 0, 4, 4, 3, 0,
    0, 1, 0, 0, 1, 1, 1,
]
const greens = { 0: 'var(--github-empty)', 1: '#216e39', 3: '#40c463', 4: '#9be9a8' }

export default function GithubWidget() {
    return (
        <motion.a href={profile.github} target="_blank" rel="noreferrer"
            aria-label="Rohit Gautam on GitHub"
            whileTap={{ scale: 0.95 }} className="flex flex-col items-center gap-2.5">
            <div className="size-[210px] rounded-[33px] bg-[var(--github-bg)] p-[18px] shadow-lg shadow-black/15">
                <div className="grid size-full grid-cols-7 grid-rows-7 gap-[5px] overflow-hidden rounded-[18px]">
                    {pattern.map((level, index) => (
                        <span key={index} className="rounded-[4px]" style={{ background: greens[level] }} />
                    ))}
                </div>
            </div>
            <span className="text-[16px] font-medium text-white drop-shadow-md">GitHub</span>
        </motion.a>
    )
}
