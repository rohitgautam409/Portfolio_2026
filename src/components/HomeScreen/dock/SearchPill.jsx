import React from 'react'
import { motion } from 'framer-motion'

export default function SearchPill() {
    return (
        <motion.a
            href="https://www.google.com/search?q=%22Rohit%20Gautam%22%20rohitgautam409"
            aria-label="Search the web for Rohit Gautam"
            rel="noreferrer"
            target="_blank"
            whileTap={{ scale: 0.95, opacity: 0.85 }}
            transition={{ duration: 0.12 }}
            className="flex items-center justify-center gap-1 w-[98px] h-[38px] rounded-full phone-glass home-glass backdrop-blur-xl cursor-pointer"
        >
            <svg
                className="w-4 h-4 fill-none stroke-current stroke-2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="text-[14px] font-semibold tracking-tight text-white/95">
                Search
            </span>
        </motion.a>
    )
}
