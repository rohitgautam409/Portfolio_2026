import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'

import { ChevronLeft } from 'lucide-react'
import AppHeader from '../AppHeader'

const DEFAULT_PHOTOS = [
    {
        src: '/photos/15b643dd-9952-400d-beda-392a79ace2d8.jpg',
        title: 'Gym Mirror Selfie', category: 'Gym',
    },
    {
        src: '/photos/232e673a-6011-4be1-a8c1-23a1de862461.jpg',
        title: 'Weights at the Gym', category: 'Gym',
    },
    {
        src: '/photos/4b3e16da-34cb-4f65-96b7-6782937def06.jpg',
        title: 'Forest Portrait', category: 'Travel & Nature',
    },
    {
        src: '/photos/4d351a5e-c062-4582-a090-865323457306.jpg',
        title: 'Behind the Wheel', category: 'Cars & Rides',
    },
    {
        src: '/photos/55eb0851-6598-4db2-bfbe-adcedf51f331.jpg',
        title: 'A Drink on the Walk', category: 'Food & Drinks',
    },
    {
        src: '/photos/6a7b3063-62fd-4051-9302-fd1336caff49.jpg',
        title: 'A Meal in the Mountains', category: 'Food & Drinks',
    },
    {
        src: '/photos/70e173d4-62d9-451f-9678-2603d9a287b3.jpg',
        title: 'Pizza and Toast', category: 'Food & Drinks',
    },
    {
        src: '/photos/a3a6e928-804a-4a4f-baac-985c409746ee.jpg',
        title: 'By the River', category: 'Travel & Nature',
    },
    {
        src: '/photos/b2235a23-a64c-465a-9d45-3f6ce6f1f3a7.jpg',
        title: 'Celebration Portrait', category: 'Portraits',
    },
    {
        src: '/photos/dea11491-bc21-46ee-b134-295037dcc451.jpg',
        title: 'At the Gym', category: 'Gym',
    },
    {
        src: '/photos/e67b185a-ad62-4e63-9557-f3b7ba66bad2.jpg',
        title: 'Photo Wall', category: 'Everyday Spaces',
    },
    {
        src: '/photos/f6410fa3-3093-4c85-823c-1de46d8df978.jpg',
        title: 'Beside the Car', category: 'Cars & Rides',
    },
    {
        src: '/photos/ff05b7fe-feba-422d-9c3b-bf6cb36eb1fc.jpg',
        title: 'Shimla Rooftops', category: 'Travel & Nature',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.08 AM.jpeg',
        title: 'Motorcycle Mirror', category: 'Cars & Rides',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.08 AM (1).jpeg',
        title: 'Footbridge in the Woods', category: 'Travel & Nature',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.08 AM (2).jpeg',
        title: 'Hanuman Statue', category: 'Travel & Nature',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.08 AM (3).jpeg',
        title: 'Hillside Railway', category: 'Travel & Nature',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.09 AM.jpeg',
        title: 'At the Counter', category: 'Everyday Spaces',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.09 AM (1).jpeg',
        title: 'Desk Setup', category: 'Everyday Spaces',
    },
    {
        src: '/photos/WhatsApp Image 2026-11-20 at 12.40.09 AM (2).jpeg',
        title: 'Restaurant Decor', category: 'Everyday Spaces',
    },
]
export default function PhotosApp({ onClose, photos = DEFAULT_PHOTOS }) {
    const [selectedIndex, setSelectedIndex] = useState(null)
    const [activeTab, setActiveTab] = useState('library')
    const [collectionOpen, setCollectionOpen] = useState(null)
    const [hasScrolled, setHasScrolled] = useState(false)
    const galleryRef = useRef(null)
    const filmstripRef = useRef(null)
    const thumbnailRefs = useRef([])

    useEffect(() => {
        if (galleryRef.current) galleryRef.current.scrollTop = 0
        setHasScrolled(false)
    }, [activeTab, collectionOpen])

    const getPhotoSrc = (item) => (typeof item === 'string' ? item : item.src)
    const getPhotoTitle = (item, index) =>
        typeof item === 'object' && item.title ? item.title : `Photo ${index + 1}`

    const categories = [...new Set(photos.map(item => typeof item === 'object' && item.category ? item.category : 'Other Photos'))]
    const visiblePhotos = collectionOpen
        ? photos.filter(item => (typeof item === 'object' && item.category ? item.category : 'Other Photos') === collectionOpen)
        : photos

    const isDetailOpen = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < visiblePhotos.length

    useEffect(() => {
        if (isDetailOpen && filmstripRef.current && thumbnailRefs.current[selectedIndex]) {
            const container = filmstripRef.current
            const item = thumbnailRefs.current[selectedIndex]
            const targetScroll = item.offsetLeft - container.offsetWidth / 2 + item.offsetWidth / 2
            container.scrollTo({
                left: targetScroll,
                behavior: 'smooth',
            })
        }
    }, [selectedIndex, isDetailOpen])

    return (
        <motion.div
            layoutId="photos-app"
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
                className="relative flex-1 flex flex-col h-full w-full overflow-hidden"
            >
                {!isDetailOpen ? (
                    <>
                        <div ref={galleryRef} className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none pb-28" onScroll={(event) => setHasScrolled(event.currentTarget.scrollTop > 8)}>
                            <AppHeader title={activeTab === 'library' ? 'Photos' : collectionOpen || 'Collections'}
                                scrolled={hasScrolled} onClose={collectionOpen ? () => setCollectionOpen(null) : onClose} />

                            <div className="px-6 mb-4">
                                <div className="text-[42px] font-semibold">
                                    {activeTab === 'library' ? 'Photos' : collectionOpen || 'Collections'}
                                </div>
                                <h4 className="text-[var(--secondary)] text-[20px] font-semibold">
                                    {activeTab === 'collections' && !collectionOpen
                                        ? categories.length + (categories.length === 1 ? ' Collection' : ' Collections')
                                        : visiblePhotos.length + (visiblePhotos.length === 1 ? ' Item' : ' Items')}
                                </h4>
                            </div>

                            {activeTab === 'collections' && !collectionOpen ? (
                                <div className="grid grid-cols-2 gap-3 px-6">
                                    {categories.map(category => {
                                        const items = photos.filter(item => (typeof item === 'object' && item.category ? item.category : 'Other Photos') === category)
                                        return (
                                            <button key={category} type="button" onClick={() => setCollectionOpen(category)} className="relative aspect-[9/10] overflow-hidden rounded-[22px] bg-[var(--panel)] text-left cursor-pointer">
                                                <img src={getPhotoSrc(items[0])} alt="" className="absolute inset-0 h-full w-full object-cover" />
                                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-4 pt-16">
                                                    <div className="text-[20px] font-semibold text-white">{category}</div>
                                                    <div className="text-[16px] text-white/75">{items.length} {items.length === 1 ? 'Photo' : 'Photos'}</div>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            ) : (
                                <>
                                    <div className="grid grid-cols-3 gap-[2px]">
                                        {visiblePhotos.map((item, index) => {
                                            const src = getPhotoSrc(item)
                                            return (
                                                <button type="button"
                                                    key={index}
                                                    onClick={() => { setHasScrolled(false); setSelectedIndex(index) }}
                                                    className="aspect-square w-full overflow-hidden bg-[var(--panel)] cursor-pointer active:opacity-80 transition-opacity"
                                                >
                                                    <img
                                                        src={src}
                                                        alt={getPhotoTitle(item, index)}
                                                        className="w-full h-full object-cover"
                                                        loading="lazy"
                                                    />
                                                </button>
                                            )
                                        })}
                                    </div>
                                </>
                            )}
                        </div>

                        <div role="group" aria-label="Photo views" className="pointer-events-auto absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center rounded-full phone-glass p-1 shadow-[0_4px_16px_rgba(0,0,0,0.25)] backdrop-blur-md">
                            <button
                                type="button"
                                aria-pressed={activeTab === 'library'}
                                onClick={() => { setActiveTab('library'); setCollectionOpen(null) }}
                                className={`relative flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[19px] font-semibold transition-colors cursor-pointer ${activeTab === 'library'
                                    ? 'bg-[var(--selected-tab)] text-[var(--ink)] backdrop-blur-xl'
                                    : 'text-[var(--ink)] opacity-75 hover:opacity-100'
                                    }`}
                            >
                                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="14" height="14" x="7" y="7" rx="3" />
                                    <path d="M4 17V7a3 3 0 0 1 3-3h10" />
                                    <circle cx="11.5" cy="11.5" r="1.5" />
                                    <path d="m7 18 4-4a2 2 0 0 1 2.8 0l4.2 4" />
                                </svg>
                                <span>Library</span>
                            </button>
                            <button
                                type="button"
                                aria-pressed={activeTab === 'collections'}
                                onClick={() => { setActiveTab('collections'); setCollectionOpen(null) }}
                                className={`relative flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[19px] font-semibold transition-colors cursor-pointer ${activeTab === 'collections'
                                    ? 'bg-[var(--selected-tab)] text-[var(--ink)] backdrop-blur-xl'
                                    : 'text-[var(--ink)] opacity-75 hover:opacity-100'
                                    }`}
                            >
                                <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                <span>Collections</span>
                            </button>
                        </div>
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative flex-1 flex flex-col h-full w-full justify-between overflow-hidden"
                    >
                        <div className="z-30 mt-4 flex items-center justify-between px-6 pt-16 pb-3">
                            <button
                                type="button"
                                onClick={() => setSelectedIndex(null)}
                                className="flex items-center justify-center p-3.5 rounded-full bg-neutral-300/20 active:scale-95 transition-transform text-blue-400 cursor-pointer"
                                aria-label="Back to grid"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>

                            <div className="flex flex-col items-center justify-center rounded-full phone-glass backdrop-blur-xl px-7 py-2 text-center shadow-lg">
                                <span className="text-[18px] font-semibold leading-tight">
                                    {getPhotoTitle(visiblePhotos[selectedIndex], selectedIndex)}
                                </span>
                                <span className="text-[16px] text-[var(--secondary)] font-medium leading-tight mt-0.5">
                                    {selectedIndex + 1} of {visiblePhotos.length}
                                </span>
                            </div>

                            <div className="w-[48px]" />
                        </div>

                        <div className="flex-1 flex items-center justify-center overflow-hidden">
                            <motion.img
                                key={selectedIndex}
                                initial={{ opacity: 0.7, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                                src={getPhotoSrc(visiblePhotos[selectedIndex])}
                                alt={getPhotoTitle(visiblePhotos[selectedIndex], selectedIndex)}
                                className="w-full max-h-[86%] object-contain shadow-2xl"
                            />
                        </div>

                        <div className="z-30 w-full pb-8 pt-3">
                            <div
                                ref={filmstripRef}
                                style={{ paddingLeft: 'calc(50% - 24px)', paddingRight: 'calc(50% - 24px)' }}
                                className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1.5 scroll-smooth"
                            >
                                {visiblePhotos.map((item, index) => {
                                    const src = getPhotoSrc(item)
                                    const isCurrent = index === selectedIndex
                                    return (
                                        <button
                                            key={index}
                                            ref={(el) => (thumbnailRefs.current[index] = el)}
                                            type="button"
                                            onClick={() => setSelectedIndex(index)}
                                            className={`relative h-18 w-12 flex-shrink-0 overflow-hidden rounded-lg transition-all cursor-pointer ${isCurrent
                                                ? 'border-4 border-current opacity-100 scale-105 shadow-lg'
                                                : 'opacity-80 hover:opacity-85 border-2 border-transparent'
                                                }`}
                                        >
                                            <img
                                                src={src}
                                                alt={`Thumbnail ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    )
}
