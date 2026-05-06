import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useLogoutMutation } from "../apis/fakeStoreApi"

const navItems = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
            </svg>
        ),
        label: "Get Voting ID",
        description: "Generate your unique voter ID for this election.",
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
        description: "File your candidacy and present yourself to voters.",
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
        description: "Securely cast your ballot with your voter ID.",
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
        description: "See live results and declared winners.",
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
        description: "Browse all candidates and their positions.",
        path: "/contestants",
        color: "rose",
    },
]

const colorMap = {
    emerald: { icon: "bg-emerald-50 text-emerald-600", active: "bg-emerald-600 text-white", hover: "hover:border-emerald-200" },
    blue:    { icon: "bg-blue-50 text-blue-600",       active: "bg-blue-600 text-white",    hover: "hover:border-blue-200" },
    amber:   { icon: "bg-amber-50 text-amber-600",     active: "bg-amber-500 text-white",   hover: "hover:border-amber-200" },
    purple:  { icon: "bg-purple-50 text-purple-600",   active: "bg-purple-600 text-white",  hover: "hover:border-purple-200" },
    rose:    { icon: "bg-rose-50 text-rose-600",       active: "bg-rose-600 text-white",    hover: "hover:border-rose-200" },
}

export default function DashboardPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const email = sessionStorage.getItem("email")
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()
    const [sidebarOpen, setSidebarOpen] = useState(false)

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

            {/* logo */}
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

            {/* nav links — takes all available space */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const c = colorMap[item.color]
                    const isActive = location.pathname === item.path
                    return (
                        <button
                            key={item.label}
                            onClick={() => {
                                setSidebarOpen(false)
                                navigate(item.path)
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                                isActive ? c.active : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                isActive ? "bg-white/20" : c.icon
                            }`}>
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            {/* user + sign out — pinned to bottom */}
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
                <div
                    className="fixed inset-0 bg-black/30 z-20 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* mobile sidebar — slides in from left */}
            <div className={`
                fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 z-30
                transition-transform duration-200 lg:hidden
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}>
                {SidebarContent}
            </div>

            {/* desktop sidebar — always visible, sticky to viewport */}
            <div className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0">
                <div className="sticky top-0 h-screen w-64 bg-white border-r border-gray-100">
                    {SidebarContent}
                </div>
            </div>

            {/* main content */}
            <div className="flex-1 flex flex-col min-w-0">

                <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
                    {/* hamburger — mobile only */}
                    <button
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-50 text-gray-500"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-base font-semibold text-gray-900">Dashboard</h1>
                        <p className="text-xs text-gray-400">2025 Delta State General Election</p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        Voting open
                    </span>
                </header>

                <main className="flex-1 px-6 py-8 max-w-4xl w-full mx-auto">
                    <p className="text-sm text-gray-400 mb-6">What would you like to do today?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {navItems.map((item) => {
                            const c = colorMap[item.color]
                            return (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                    className={`group bg-white border border-gray-100 rounded-2xl p-5 flex items-start gap-4 text-left hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${c.hover}`}
                                >
                                    <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.icon}`}>
                                        {item.icon}
                                    </span>
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-900 text-sm mb-0.5">{item.label}</p>
                                        <p className="text-xs text-gray-400 leading-relaxed">{item.description}</p>
                                    </div>
                                    <svg className="w-4 h-4 text-gray-300 shrink-0 mt-0.5 group-hover:text-gray-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            )
                        })}
                    </div>
                </main>
            </div>
        </div>
    )
}