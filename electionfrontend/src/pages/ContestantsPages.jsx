import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useLogoutMutation, useGetContestantsByPositionQuery } from "../apis/fakeStoreApi"


const navItems = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
            </svg>
        ),
        label: "Get Voting ID",
        path: "/generateid",
        color: "emerald",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
        label: "Become a Contestant",
        path: "/contestant",
        color: "blue",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        label: "Cast Your Vote",
        path: "/vote",
        color: "amber",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
            </svg>
        ),
        label: "View Winners",
        path: "/results",
        color: "purple",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
        label: "View Contestants",
        path: "/contestants",
        color: "rose",
    },
]

const colorMap = {
    emerald: { icon: "bg-emerald-50 text-emerald-600", active: "bg-emerald-600 text-white" },
    blue:    { icon: "bg-blue-50 text-blue-600",       active: "bg-blue-600 text-white" },
    amber:   { icon: "bg-amber-50 text-amber-600",     active: "bg-amberald-500 text-white" },
    purple:  { icon: "bg-purple-50 text-purple-600",   active: "bg-purple-600 text-white" },
    rose:    { icon: "bg-rose-50 text-rose-600",       active: "bg-rose-600 text-white" },
}

const positions = [
    {
        key: "governor",
        label: "Governor",
        shortLabel: "Gov",
        color: "emerald",
        badge: "bg-emerald-100 text-emerald-700 ring-emerald-200",
        activeBg: "bg-emerald-600",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364-.707-.707M6.343 6.343l-.707-.707m12.728 0-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        ),
    },
    {
        key: "deputy_governor",
        label: "Deputy Governor",
        shortLabel: "Dep. Gov",
        color: "blue",
        badge: "bg-blue-100 text-blue-700 ring-blue-200",
        activeBg: "bg-blue-600",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
    },
    {
        key: "speaker",
        label: "Speaker",
        shortLabel: "Speaker",
        color: "amber",
        badge: "bg-amber-100 text-amber-700 ring-amber-200",
        activeBg: "bg-amber-500",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
            </svg>
        ),
    },
    {
        key: "deputy_speaker",
        label: "Deputy Speaker",
        shortLabel: "Dep. Speaker",
        color: "purple",
        badge: "bg-purple-100 text-purple-700 ring-purple-200",
        activeBg: "bg-purple-600",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
    },
]

function SkeletonRow() {
    return (
        <div className="flex items-center gap-4 px-5 py-4 animate-pulse">
            <div className="w-9 h-9 rounded-full bg-gray-100 shrink-0" />
            <div className="flex-1 space-y-1.5">
                <div className="h-3.5 bg-gray-100 rounded w-40" />
                <div className="h-3 bg-gray-100 rounded w-24" />
            </div>
            <div className="h-5 w-20 bg-gray-100 rounded-full" />
            <div className="h-3 w-24 bg-gray-100 rounded" />
        </div>
    )
}

function ContestantRow({ contestant, index, positionColor }) {
    const initials = contestant.name
        ? contestant.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
        : "??"

    const avatarColors = [
        "bg-emerald-100 text-emerald-700",
        "bg-blue-100 text-blue-700",
        "bg-amber-100 text-amber-700",
        "bg-purple-100 text-purple-700",
        "bg-rose-100 text-rose-700",
        "bg-cyan-100 text-cyan-700",
    ]
    const avatarColor = avatarColors[index % avatarColors.length]

    return (
        <div className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group">
            {/* avatar */}
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColor}`}>
                {initials}
            </div>

            {/* name + id */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                    {contestant.name ?? "Unknown Name"}
                </p>
            </div>

            {/* party badge */}
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset shrink-0 ${positionColor.badge}`}>
                {contestant.party ?? "Independent"}
            </span>
        </div>
    )
}

export default function ContestantsPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const email = sessionStorage.getItem("email")
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const [selectedPosition, setSelectedPosition] = useState(null)

    const activePos = positions.find(p => p.key === selectedPosition)

    const {
        data: contestants,
        isLoading,
        isFetching,
        isError,
        error,
    } = useGetContestantsByPositionQuery(selectedPosition, {
        skip: !selectedPosition,
    })

    const handleSignOut = async () => {
        try {
            await logout(email).unwrap()
        } catch (err) {
            console.error(err)
        }
        sessionStorage.removeItem("email")
        navigate("/")
    }

    const SidebarContent = (
        <div className="flex flex-col h-full">
            <div className="px-5 py-5 border-b border-gray-100 flex items-center gap-3 shrink-0">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
                <div>
                    <p className="font-bold text-gray-900 text-sm leading-tight">Delta INEC</p>
                    <p className="text-xs text-gray-400">Electoral Commission</p>
                </div>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const c = colorMap[item.color]
                    const isActive = location.pathname === item.path
                    return (
                        <button
                            key={item.label}
                            onClick={() => { setSidebarOpen(false); navigate(item.path) }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                                isActive ? c.active : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-white/20" : c.icon}`}>
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            <div className="px-3 py-4 border-t border-gray-100 shrink-0">
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 mb-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold shrink-0">
                        {email?.[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-700 truncate">{email}</p>
                        <p className="text-xs text-gray-400">Voter</p>
                    </div>
                </div>
                <button
                    onClick={handleSignOut}
                    disabled={isLoggingOut}
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                              d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                    </svg>
                    {isLoggingOut ? "Signing out..." : "Sign out"}
                </button>
            </div>
        </div>
    )

    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* mobile overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/30 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* mobile sidebar */}
            <div className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 z-30 transition-transform duration-200 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                {SidebarContent}
            </div>

            {/* desktop sidebar */}
            <div className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0">
                <div className="sticky top-0 h-screen w-64 bg-white border-r border-gray-100">
                    {SidebarContent}
                </div>
            </div>

            {/* main content */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* header */}
                <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
                    <button className="lg:hidden p-2 rounded-lg hover:bg-gray-50 text-gray-500" onClick={() => setSidebarOpen(true)}>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-base font-semibold text-gray-900">View Contestants</h1>
                        <p className="text-xs text-gray-400">2025 Delta State General Election</p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        Voting open
                    </span>
                </header>

                <main className="flex-1 px-6 py-8 max-w-3xl w-full mx-auto">

                    {/* position selector */}
                    <div className="mb-8">
                        <p className="text-sm text-gray-500 mb-3">Select a position to view its contestants</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {positions.map((pos) => {
                                const isActive = selectedPosition === pos.key
                                return (
                                    <button
                                        key={pos.key}
                                        onClick={() => setSelectedPosition(pos.key)}
                                        className={`flex flex-col items-center gap-2 px-3 py-4 rounded-2xl border-2 text-center transition-all duration-150 ${
                                            isActive
                                                ? `${pos.activeBg} border-transparent text-white shadow-md scale-[1.02]`
                                                : "bg-white border-gray-100 text-gray-600 hover:border-gray-200 hover:shadow-sm"
                                        }`}
                                    >
                                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${isActive ? "bg-white/20" : pos.badge.replace("ring-1 ring-inset", "")}`}>
                                            {pos.icon}
                                        </span>
                                        <span className="text-xs font-semibold leading-tight">{pos.shortLabel}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* results panel */}
                    {!selectedPosition ? (
                        <div className="bg-white rounded-2xl border border-gray-100 flex flex-col items-center justify-center py-16 px-6 text-center">
                            <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mb-4">
                                <svg className="w-7 h-7 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-700 mb-1">No position selected</p>
                            <p className="text-xs text-gray-400">Choose a position above to load its contestants.</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                            {/* panel header */}
                            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${activePos.badge}`}>
                                    {activePos.icon}
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{activePos.label} Contestants</p>
                                    {!isLoading && !isFetching && contestants && (
                                        <p className="text-xs text-gray-400">{contestants.length} candidate{contestants.length !== 1 ? "s" : ""} registered</p>
                                    )}
                                </div>
                            </div>

                            {/* column headings */}
                            <div className="flex items-center gap-4 px-5 py-2.5 bg-gray-50 border-b border-gray-100">
                                <div className="w-9 shrink-0" />
                                <p className="flex-1 text-xs font-semibold text-gray-400 uppercase tracking-wide">Name / ID</p>
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide shrink-0">Party</p>
                            </div>

                            {/* body */}
                            {(isLoading || isFetching) ? (
                                <div className="divide-y divide-gray-50">
                                    {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
                                </div>
                            ) : isError ? (
                                <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                                    <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-3">
                                        <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                        </svg>
                                    </div>
                                    <p className="text-sm font-semibold text-gray-700 mb-1">Failed to load contestants</p>
                                    <p className="text-xs text-gray-400">{error?.data?.message ?? "Please check your connection and try again."}</p>
                                </div>
                            ) : !contestants || contestants.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                                    <p className="text-sm font-semibold text-gray-700 mb-1">No contestants yet</p>
                                    <p className="text-xs text-gray-400">No one has filed for {activePos.label} yet.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50">
                                    {contestants.map((contestant, i) => (
                                        <ContestantRow
                                            key={contestant.contestantId ?? contestant._id ?? i}
                                            contestant={contestant}
                                            index={i}
                                            positionColor={activePos}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}