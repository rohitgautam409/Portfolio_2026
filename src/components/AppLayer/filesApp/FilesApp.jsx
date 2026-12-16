import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

import AppHeader from '../AppHeader'
import { profile } from '../../profile'

const experience = [
    {
        company: 'CRED',
        role: 'Software Engineer, Frontend',
        period: 'Nov 2022 — Mar 2026',
        description:
            'Spearheaded development across 10+ lines of business and shipped products to 11.6M monthly users, working closely with product design, engineering and QA.',
        accent: 'bg-red-500',
        short: 'C',
    },
    {
        company: 'FrontRow',
        role: 'Software Engineer, Frontend',
        period: 'May 2022 — Oct 2022 · Hybrid',
        description:
            'Built core features like gamification and live class experiences with a strong focus on robust UI systems and smooth user flows.',
        accent: 'bg-white text-black',
        short: 'F',
    },
    {
        company: 'Myntra',
        role: 'Frontend Engineer',
        period: 'Jan 2021 — Apr 2022',
        description:
            'Improved product discoverability and optimized the mobile shopping experience through responsive and performant UI work.',
        accent: 'bg-pink-500',
        short: 'M',
    },
    {
        company: 'Lishash',
        role: 'Mobile Engineer Intern',
        period: 'May 2021 — Nov 2021 · Remote',
        description:
            'Designed and developed critical features in a social networking app, including secure login, profile experience, and interactive user flows.',
        accent: 'bg-cyan-500',
        short: 'L',
    },
    {
        company: '# Studio',
        role: 'UI/UX Developer & Designer',
        period: 'Mar 2020 — Present · Remote',
        description:
            'Designed and shipped Android apps, built product concepts, and created polished user experiences across mobile and web interfaces.',
        accent: 'bg-violet-500',
        short: '#',
    },
]

const education = [
    {
        degree: 'B.Tech, Electronics & Communication Engineering',
        school: 'U.S.I.C.T, GGSIPU',
        period: 'Jun 2018 — Jun 2022 · Delhi',
    },
    {
        degree: 'B.9 CGPA · Gold Medalist',
        school: 'University Rank Holder',
        period: 'Academic Excellence',
    },
]

function ResumeDownload({ className, children }) {
    if (!profile.resumePdf) {
        return (
            <button type="button" disabled aria-label="Résumé PDF coming soon"
                title="Résumé PDF coming soon" className={className + ' opacity-50 disabled:cursor-not-allowed'}>
                {children}
            </button>
        )
    }

    return (
        <a href={profile.resumePdf} download="Rohit-Gautam-Resume.pdf"
            aria-label="Download résumé PDF" className={className}>
            {children}
        </a>
    )
}

export default function FilesApp({ onClose }) {
    const [hasScrolled, setHasScrolled] = useState(false)

    return (
        <motion.div
            layoutId="files-app"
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
                className="flex flex-col h-full w-full overflow-hidden"
            >

                <div className='flex-1 overflow-y-auto scrollbar-none' onScroll={(event) => setHasScrolled(event.currentTarget.scrollTop > 8)}>
                    <AppHeader title="Resume" scrolled={hasScrolled} onClose={onClose}
                        action={<ResumeDownload
                            className="rounded-full bg-neutral-300/20 p-4 text-blue-400 backdrop-blur-md">
                            <Download className="size-6" />
                        </ResumeDownload>} />

                    <div className="pb-14">
                        <div className="px-6">
                            <div className="relative flex justify-between items-center">
                                <div className="text-[42px] font-semibold">
                                    Resume
                                </div>

                                <div className="absolute right-2 top-2 w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
                                    <img
                                        src={profile.photo}
                                        alt="Profile"
                                        className="w-full h-full object-cover object-[50%_35%]"
                                    />
                                </div>
                            </div>

                            <div className="mt-6">
                                <p className="text-[26px] font-semibold">{profile.name}</p>
                                <div className="mt-1 flex items-center gap-2">
                                    <p className="text-[18px] text-[var(--secondary)]">Software Engineer</p>
                                    <span className="h-1 w-1 rounded-full bg-neutral-400"></span>
                                    <p className="text-[18px] text-[var(--secondary)]">Occasionally Designer</p>
                                </div>
                                <p className="mt-1 text-[18px] text-[var(--secondary)]">{profile.city}</p>
                            </div>

                            <div className="mt-8 mb-4">
                                <p className="pl-1 text-[22px] font-bold text-[var(--secondary)] tracking-tight">Experience</p>
                            </div>

                            <div className="rounded-[26px] phone-panel border border-[var(--line)] p-5 shadow-xl">
                                <div className="space-y-6">
                                    {experience.map((item, index) => (
                                        <div key={item.company} className="relative">
                                            {index !== experience.length - 1 && (
                                                <div className="absolute left-[19px] top-11 bottom-0 w-[2px] bg-neutral-700/60" />
                                            )}

                                            <div className={`absolute left-0 top-0.5 flex h-10 w-10 items-center justify-center rounded-xl text-[15px] font-black shadow-md ${item.accent}`}>
                                                {item.short}
                                            </div>

                                            <div className="pl-16">
                                                <h4 className="text-[22px] font-bold tracking-tight">{item.company}</h4>
                                                <p className="mt-1 text-[18px] font-semibold text-[var(--secondary)]">{item.role}</p>
                                                <p className="mt-0.5 text-[16px] font-medium text-[var(--secondary)]">{item.period}</p>
                                                <p className="mt-2.5 text-[18px] leading-relaxed text-[var(--secondary)]">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 mb-4">
                                <p className="pl-1 text-[22px] font-bold text-[var(--secondary)] tracking-tight">Education</p>
                            </div>

                            <div className="rounded-[26px] phone-panel border border-[var(--line)] p-5 shadow-xl">
                                <div className="space-y-6">
                                    {education.map((item, index) => (
                                        <div key={`${item.school}-${index}`} className="flex items-start gap-4">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-[16px] font-black text-white shadow-md">
                                                {index + 1}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-[20px] font-bold tracking-tight leading-snug">{item.degree}</h4>
                                                <p className="mt-1 text-[16px] font-semibold text-[var(--secondary)]">{item.school}</p>
                                                <p className="mt-0.5 text-[15px] font-medium text-[var(--secondary)]">{item.period}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 mb-4">
                                <p className="pl-1 text-[22px] font-bold text-[var(--secondary)] tracking-tight">Skills</p>
                            </div>

                            <div className="rounded-[26px] phone-panel border border-[var(--line)] p-5 shadow-xl">
                                <div className='flex flex-col'>
                                    <h3 className='text-[16px] text-[var(--secondary)]'>LANGUAGES</h3>
                                    <p className='font-semibold text-[22px]'>JavaScript, TypeScript, Python, C++, C#</p>
                                    <div className='my-4 border-neutral-600 border-t-2'></div>
                                </div>
                                <div className='flex flex-col'>
                                    <h3 className='text-[16px] text-[var(--secondary)]'>FRAMEWORKS</h3>
                                    <p className='font-semibold text-[22px]'>React, Tailwind CSS, Three.js, Express</p>
                                    <div className='my-4 border-neutral-600 border-t-2'></div>
                                </div>
                                <div className='flex flex-col'>
                                    <h3 className='text-[16px] text-[var(--secondary)]'>DATABASES</h3>
                                    <p className='font-semibold text-[22px]'>MongoDB, PostgreSQL, SQL</p>
                                    <div className='my-4 border-neutral-600 border-t-2'></div>
                                </div>
                                <div className='flex flex-col'>
                                    <h3 className='text-[16px] text-[var(--secondary)]'>LIBRARIES</h3>
                                    <p className='font-semibold text-[22px]'>React Three Fiber, Next.js, Prisma, Mongoose</p>

                                </div>
                            </div>

                            <ResumeDownload
                                className="mt-8 mb-6 flex w-full items-center justify-center gap-3 rounded-[26px] bg-blue-600 px-6 h-16 text-[22px] font-bold text-white tracking-tight shadow-lg shadow-blue-600/30 hover:bg-blue-500 active:scale-[0.98] transition-all cursor-pointer"
                            >
                                <Download className="h-6 w-6 stroke-[3]" />
                                <span>{profile.resumePdf ? 'Download PDF' : 'PDF coming soon'}</span>
                            </ResumeDownload>
                        </div>
                    </div>

                </div>

            </motion.div>
        </motion.div>
    )
}
