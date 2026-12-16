export default function HomeIndicator({ onHome, light }) {
    return (
        <button type="button" aria-label="Return to home screen" onClick={onHome}
            className="absolute inset-x-0 bottom-0 z-50 flex h-8 w-full items-end justify-center pb-[10px]"
            style={{ background: 'linear-gradient(transparent, var(--page) 60%)' }}>
            <span className={`h-[6px] w-[156px] rounded-full ${light ? 'bg-black' : 'bg-white'}`} />
        </button>
    )
}
