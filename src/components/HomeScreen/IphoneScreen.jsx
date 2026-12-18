import { useEffect, useState } from 'react'
import { apps } from './apps'
import { motion, AnimatePresence } from 'framer-motion'
import StatusBar from './StatusBar'
import WidgetsRow from './widgets/WidgetsRow'
import AppGrid from './appgrid/AppGrid'
import DockSection from './dock/DockSection'
import HomeIndicator from './dock/HomeIndicator'
import SettingsApp from '../AppLayer/settingsApp/SettingsApp'
import SpotifyApp from '../AppLayer/spotifyApp/SpotifyApp'
import useSpotify from '../AppLayer/spotifyApp/useSpotify'
import NotesApp from '../AppLayer/notesApp/NotesApp'
import AppStoreApp from '../AppLayer/appStoreApp/AppStoreApp'
import PhotosApp from '../AppLayer/photosApp/PhotosApp'
import MailApp from '../AppLayer/mailApp/MailApp'
import FilesApp from '../AppLayer/filesApp/FilesApp'
import AboutApp from '../AppLayer/aboutApp/AboutApp'

const screens = {
    settings: SettingsApp, spotify: SpotifyApp, notes: NotesApp, appstore: AppStoreApp,
    photos: PhotosApp, email: MailApp, filestorage: FilesApp, about: AboutApp,
}

function currentApp() {
    return apps.find(app => location.hash === '#' + app.id)?.id ?? null
}

export default function IphoneScreen() {
    const [activeApp, setActiveApp] = useState(currentApp)
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('phone-theme') !== 'light')
    const music = useSpotify()
    const Screen = screens[activeApp]
    const light = !darkMode && activeApp !== 'spotify'

    function openApp(id) {
        if (activeApp === id) return
        if (activeApp && !history.state?.phoneDepth) {
            history.replaceState(null, '', location.pathname + location.search)
            history.pushState({ phoneDepth: 1 }, '', '#' + activeApp)
        }
        history.pushState({ phoneDepth: (history.state?.phoneDepth || 0) + 1 }, '', '#' + id)
        setActiveApp(id)
    }

    function home() {
        if (history.state?.phoneDepth) {
            history.go(-history.state.phoneDepth)
        } else {
            history.replaceState(null, '', location.pathname + location.search)
            setActiveApp(null)
        }
    }

    function back() {
        if (history.state?.phoneDepth) history.back()
        else home()
    }

    useEffect(() => {
        const sync = () => setActiveApp(currentApp())
        const escape = event => {
            if (event.key === 'Escape' && currentApp()) back()
        }
        window.addEventListener('hashchange', sync)
        window.addEventListener('popstate', sync)
        window.addEventListener('keydown', escape)
        return () => {
            window.removeEventListener('hashchange', sync)
            window.removeEventListener('popstate', sync)
            window.removeEventListener('keydown', escape)
        }
    }, [])

    useEffect(() => {
        const name = apps.find(app => app.id === activeApp)?.name
        document.title = name ? name + ' · Rohit Gautam' : 'Rohit Gautam · Frontend Engineer'
    }, [activeApp])

    return (
        <div
            data-appearance={light ? "light" : "dark"}
            className="relative cursor-default overflow-hidden select-text text-white shadow-2xl pointer-events-auto bg-black bg-cover bg-center"
            style={{
                width: '470px',
                height: '1010px',
                borderRadius: '70px',
                backgroundImage: "url('/iphone-17-pro/textures/Champion_Mentality_n_Motion.png')",
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
            }}
        >
            <StatusBar inApp={!!activeApp} light={light && !!activeApp} track={music.current} onMusic={() => openApp('spotify')} />
            {activeApp && <HomeIndicator onHome={home} light={light} />}

            <motion.div
                animate={{
                    scale: activeApp ? 0.94 : 1,
                }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 z-0 flex flex-col justify-between px-3 pt-[84px] pb-[21px]"
                inert={!!activeApp}
                style={{ pointerEvents: activeApp ? 'none' : 'auto' }}
            >
                <div className="flex flex-col w-full">
                    <WidgetsRow />
                </div>

                <div className="h-full w-full mt-6">
                    <AppGrid onOpenApp={openApp} />
                </div>

                <div className="px-2 flex flex-col items-center">
                    <DockSection onOpenApp={openApp} />
                </div>
            </motion.div>

            <AnimatePresence>
                {Screen && (
                    <Screen key={activeApp} onClose={back} onOpenApp={openApp} music={activeApp === 'spotify' ? music : undefined}
                        darkMode={darkMode} onToggleTheme={() => {
                            localStorage.setItem('phone-theme', darkMode ? 'light' : 'dark')
                            setDarkMode(!darkMode)
                        }} />
                )}
            </AnimatePresence>
        </div>
    )
}
