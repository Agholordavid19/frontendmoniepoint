// pages/VotingId.jsx
import { useNavigate } from "react-router-dom"
import { useGetVotingIdQuery } from "../apis/fakeStoreApi"

function formatInstant(isoString) {
    if (!isoString) return "—"
    const d = new Date(isoString)
    return (
        d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
        ", " +
        d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    )
}

export default function VotingIdPage() {
    const email = sessionStorage.getItem("email")
    const navigate = useNavigate()
    const { data: details, isLoading, isError } = useGetVotingIdQuery(email)

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center">
                <p className="text-gray-400 text-sm">Generating your voting ID...</p>
            </div>
        )
    }

    if (isError || !details) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center flex-col gap-3">
                <p className="text-red-400 text-sm">Something went wrong. Please go back and try again.</p>
                <p className="text-gray-400 text-xs">Logged in as: {email ?? "not found — please log in again"}</p>
                <button
                    onClick={() => navigate("/dashboard")}
                    className="mt-2 text-sm text-emerald-600 font-medium hover:underline"
                >
                    ← Back to Dashboard
                </button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 w-full max-w-md">

                <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                                  d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-medium text-gray-900 text-sm">Voting ID</p>
                        <p className="text-xs text-gray-400">Delta State Electoral Commission</p>
                    </div>
                    <span className="ml-auto text-xs font-medium bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                        Active
                    </span>
                </div>

                <div className="bg-gray-50 rounded-xl px-4 py-3 mb-4 font-mono">
                    <p className="text-xs text-gray-400 mb-1">Voting ID</p>
                    <p className="text-lg font-semibold text-gray-900 tracking-widest">{details.votingId}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-gray-50 rounded-xl px-4 py-3">
                        <p className="text-xs text-gray-400 mb-1">Created at</p>
                        <p className="text-sm font-medium text-gray-900">{formatInstant(details.createdAt)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl px-4 py-3">
                        <p className="text-xs text-gray-400 mb-1">Expires at</p>
                        <p className="text-sm font-medium text-amber-700">{formatInstant(details.expiresAt)}</p>
                    </div>
                </div>

                {/* back button */}
                <button
                    onClick={() => navigate("/dashboard")}
                    className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Dashboard
                </button>

            </div>
        </div>
    )
}