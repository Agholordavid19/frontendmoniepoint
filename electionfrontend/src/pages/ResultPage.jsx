import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useGetWinnersQuery } from "../apis/fakeStoreApi"

/* ─── position meta ─────────────────────────────────────────── */
const positionMeta = {
    GOVERNOR: {
        label: "Governor",
        color: "emerald",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
        ),
    },
    DEPUTY_GOVERNOR: {
        label: "Deputy Governor",
        color: "blue",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
    },
    SPEAKER: {
        label: "Speaker",
        color: "purple",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
        ),
    },
    DEPUTY_SPEAKER: {
        label: "Deputy Speaker",
        color: "amber",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
    },
}

const colorMap = {
    emerald: {
        icon: "bg-emerald-50 text-emerald-600",
        badge: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
        bar: "bg-emerald-500",
        border: "border-emerald-200",
        glow: "shadow-emerald-100",
        crown: "text-emerald-500",
    },
    blue: {
        icon: "bg-blue-50 text-blue-600",
        badge: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
        bar: "bg-blue-500",
        border: "border-blue-200",
        glow: "shadow-blue-100",
        crown: "text-blue-500",
    },
    purple: {
        icon: "bg-purple-50 text-purple-600",
        badge: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
        bar: "bg-purple-500",
        border: "border-purple-200",
        glow: "shadow-purple-100",
        crown: "text-purple-500",
    },
    amber: {
        icon: "bg-amber-50 text-amber-600",
        badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
        bar: "bg-amber-500",
        border: "border-amber-200",
        glow: "shadow-amber-100",
        crown: "text-amber-500",
    },
}

/* ─── skeleton loader ────────────────────────────────────────── */
function SkeletonCard() {
    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gray-100" />
                <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-100 rounded w-1/3" />
                    <div className="h-2 bg-gray-100 rounded w-1/4" />
                </div>
            </div>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-100" />
                <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-100 rounded w-2/3" />
                    <div className="h-3 bg-gray-100 rounded w-1/3" />
                </div>
            </div>
            <div className="h-2 bg-gray-100 rounded-full w-full" />
        </div>
    )
}

/* ─── single winner card ─────────────────────────────────────── */
function WinnerCard({ winner, maxVotes }) {
    const meta = positionMeta[winner.position] ?? {
        label: winner.position,
        color: "emerald",
        icon: null,
    }
    const c = colorMap[meta.color]
    const noContestant = winner.name === "No contestant"
    const pct = maxVotes > 0 && !noContestant ? Math.round((winner.votes / maxVotes) * 100) : 0
    const initials = noContestant
        ? "—"
        : winner.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()

    return (
        <div className={`bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${c.glow}`}>
            {/* position header */}
            <div className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.icon}`}>
                    {meta.icon}
                </span>
                <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{meta.label}</p>
                    {!noContestant && (
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.badge}`}>
                            {winner.party}
                        </span>
                    )}
                </div>
                {!noContestant && (
                    <svg className={`w-5 h-5 ml-auto shrink-0 ${c.crown}`} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                )}
            </div>

            {/* winner identity */}
            {noContestant ? (
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-300 text-lg font-bold shrink-0">
                        —
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-400 italic">No contestants registered</p>
                        <p className="text-xs text-gray-300">0 votes</p>
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border-2 ${c.border} ${c.icon}`}>
                        {initials}
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{winner.name}</p>
                        <p className="text-xs text-gray-400">
                            {winner.votes.toLocaleString()} {winner.votes === 1 ? "vote" : "votes"}
                        </p>
                    </div>
                </div>
            )}

            {/* vote bar */}
            <div>
                <div className="flex justify-between items-center mb-1.5">
                    <p className="text-xs text-gray-400">Vote share</p>
                    <p className="text-xs font-semibold text-gray-600">{pct}%</p>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-700 ${c.bar}`}
                        style={{ width: `${pct}%` }}
                    />
                </div>
            </div>
        </div>
    )
}

/* ─── main page ──────────────────────────────────────────────── */
export default function ResultsPage() {
    const navigate = useNavigate()
    const { data: winners, isLoading, isError, refetch } = useGetWinnersQuery()

    const maxVotes = useMemo(() => {
        if (!winners) return 0
        return Math.max(...winners.map(w => w.votes ?? 0), 1)
    }, [winners])

    const totalVotes = useMemo(() => {
        if (!winners) return 0
        // sum unique voters: each vote touches all 4 positions, so use governor votes as proxy
        // (or just show total across positions for display)
        return winners.reduce((acc, w) => acc + (w.votes ?? 0), 0)
    }, [winners])

    return (
        <div className="flex-1 flex flex-col min-w-0">
            {/* sticky header — matches dashboard pattern */}
            <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
                    title="Back to dashboard"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <div>
                    <h1 className="text-base font-semibold text-gray-900">Election Results</h1>
                    <p className="text-xs text-gray-400">2025 Delta State General Election</p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1.5 rounded-full">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
                    </svg>
                    Live results
                </span>
            </header>

            <main className="flex-1 px-6 py-8 max-w-4xl w-full mx-auto">

                {/* summary banner */}
                {!isLoading && !isError && winners && (
                    <div className="bg-white border border-gray-100 rounded-2xl px-5 py-4 mb-6 flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Total votes cast (all positions)</p>
                                <p className="text-lg font-bold text-gray-900">{totalVotes.toLocaleString()}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => refetch()}
                            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                            </svg>
                            Refresh
                        </button>
                    </div>
                )}

                {/* loading */}
                {isLoading && (
                    <>
                        <p className="text-sm text-gray-400 mb-6">Loading results…</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[0, 1, 2, 3].map(i => <SkeletonCard key={i} />)}
                        </div>
                    </>
                )}

                {/* error */}
                {isError && (
                    <div className="bg-white border border-red-100 rounded-2xl p-8 flex flex-col items-center gap-3 text-center">
                        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                        </div>
                        <p className="text-sm font-semibold text-gray-700">Failed to load results</p>
                        <p className="text-xs text-gray-400">Could not reach the server. Please try again.</p>
                        <button
                            onClick={() => refetch()}
                            className="mt-1 px-4 py-2 bg-gray-900 text-white text-xs font-medium rounded-xl hover:bg-gray-700 transition-colors"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {/* winner cards */}
                {!isLoading && !isError && winners && (
                    <>
                        <p className="text-sm text-gray-400 mb-6">Declared winners per position</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {winners.map(winner => (
                                <WinnerCard key={winner.position} winner={winner} maxVotes={maxVotes} />
                            ))}
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}