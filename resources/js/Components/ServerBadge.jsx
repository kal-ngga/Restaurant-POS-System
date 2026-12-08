import { usePage } from '@inertiajs/react'

export default function ServerBadge({ className = '' }) {
    const { serverHostname } = usePage().props

    if (!serverHostname) {
        return null
    }

    return (
        <footer className={`w-full py-3 px-4 flex justify-center items-center ${className}`}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-gray-100 text-gray-600 border border-gray-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Served from: {serverHostname}
            </span>
        </footer>
    )
}
