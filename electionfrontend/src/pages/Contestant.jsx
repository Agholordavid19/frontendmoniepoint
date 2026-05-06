// pages/ContestantPage.jsx
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
    useRegisterContestantMutation,
    useUpdateContestantMutation,
    useGetContestantByEmailQuery,
} from "../apis/fakeStoreApi"

const PARTIES = [
    "AAC", "ADC", "ADP", "AFP", "AGN", "ANPP", "APM", "APP", "APC", "ARP",
    "BP", "CAP", "CDP", "DA", "ID", "KOWA", "LP", "MPN", "NAC", "NCP",
    "NDC", "NNPP", "NPC", "NRM", "PDP", "PPA", "PRP", "PT", "SDP", "UPP",
    "YPP", "ZLP"
]

const POSITIONS = [
    "GOVERNOR",
    "DEPUTY_GOVERNOR",
    "SPEAKER",
    "DEPUTY_SPEAKER"
]

function RegisterContestantForm({ email, onRegistered }) {
    const navigate = useNavigate()
    const [registerContestant, { isLoading }] = useRegisterContestantMutation()

    const [party, setParty] = useState("")
    const [position, setPosition] = useState("")
    const [errorMsg, setErrorMsg] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg("")
        try {
            const result = await registerContestant({ email, party, position }).unwrap()
            onRegistered(result) // ✅ pass result up so parent can switch to profile view
        } catch (err) {
            setErrorMsg(err?.data?.message || "Something went wrong. Please try again.")
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 w-full max-w-md">

                <div className="flex items-center gap-3 mb-8">
                    <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900 text-sm">Delta INEC</p>
                        <p className="text-xs text-gray-400">Electoral Commission</p>
                    </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-1">File Your Candidacy</h2>
                <p className="text-sm text-gray-400 mb-6">
                    Register as a contestant for the 2025 Delta State General Election.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1.5">Political Party</label>
                        <select
                            value={party}
                            onChange={(e) => setParty(e.target.value)}
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
                        >
                            <option value="" disabled>Select your party</option>
                            {PARTIES.map((p) => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1.5">Position</label>
                        <select
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
                        >
                            <option value="" disabled>Select a position</option>
                            {POSITIONS.map((pos) => (
                                <option key={pos} value={pos}>{pos.replace(/_/g, " ")}</option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-gray-50 rounded-xl px-4 py-3">
                        <p className="text-xs text-gray-400 mb-0.5">Filing as</p>
                        <p className="text-sm font-medium text-gray-900">{email}</p>
                    </div>

                    {errorMsg && (
                        <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{errorMsg}</p>
                    )}

                    <div className="flex gap-3 pt-1">
                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                        >
                            {isLoading ? "Filing..." : "File Candidacy"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

function UpdateContestantForm({ email, current, onCancel, onUpdated }) {
    const [updateContestant, { isLoading }] = useUpdateContestantMutation()

    const [party, setParty] = useState(current.party ?? "")
    const [position, setPosition] = useState(current.position ?? "")
    const [errorMsg, setErrorMsg] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg("")
        try {
            const result = await updateContestant({ email, party, position }).unwrap()
            onUpdated(result) // ✅ pass updated data up so profile view refreshes instantly
        } catch (err) {
            setErrorMsg(err?.data?.message || "Update failed. Please try again.")
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 mt-6 border-t border-gray-100 pt-6">
            <p className="text-sm font-semibold text-gray-700">Update Your Details</p>

            <div>
                <label className="text-xs font-medium text-gray-600 block mb-1.5">Political Party</label>
                <select
                    value={party}
                    onChange={(e) => setParty(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                    <option value="" disabled>Select your party</option>
                    {PARTIES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>

            <div>
                <label className="text-xs font-medium text-gray-600 block mb-1.5">Position</label>
                <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                    <option value="" disabled>Select a position</option>
                    {POSITIONS.map((pos) => (
                        <option key={pos} value={pos}>{pos.replace(/_/g, " ")}</option>
                    ))}
                </select>
            </div>

            {errorMsg && (
                <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{errorMsg}</p>
            )}

            <div className="flex gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                >
                    {isLoading ? "Updating..." : "Save Changes"}
                </button>
            </div>
        </form>
    )
}

function ContestantProfile({ email, profile, onProfileUpdated }) {
    const navigate = useNavigate()
    const [showUpdateForm, setShowUpdateForm] = useState(false)

    const handleUpdated = (updatedData) => {
        onProfileUpdated(updatedData) // ✅ bubble up to main page
        setShowUpdateForm(false)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 w-full max-w-md">

                <div className="flex items-center gap-3 mb-8">
                    <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900 text-sm">Delta INEC</p>
                        <p className="text-xs text-gray-400">Electoral Commission</p>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Your Candidacy</h2>
                        <p className="text-xs text-gray-400 mt-0.5">2025 Delta State General Election</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        Active
                    </span>
                </div>

                <div className="bg-gray-50 rounded-2xl px-5 py-4 space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-400 font-medium">Full Name</p>
                        <p className="text-sm font-semibold text-gray-900">{profile.name ?? "—"}</p>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-400 font-medium">Party</p>
                        <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                            {profile.party ?? "—"}
                        </span>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-400 font-medium">Position</p>
                        <p className="text-sm font-semibold text-gray-900">
                            {profile.position?.replace(/_/g, " ") ?? "—"}
                        </p>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-400 font-medium">Email</p>
                        <p className="text-xs font-medium text-gray-700">{email}</p>
                    </div>
                </div>

                {!showUpdateForm ? (
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={() => setShowUpdateForm(true)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                        >
                            Update Profile
                        </button>
                    </div>
                ) : (
                    <UpdateContestantForm
                        email={email}
                        current={profile}
                        onCancel={() => setShowUpdateForm(false)}
                        onUpdated={handleUpdated}
                    />
                )}
            </div>
        </div>
    )
}

export default function ContestantPage() {
    const email = sessionStorage.getItem("email")

    const [localProfile, setLocalProfile] = useState(null)

    const { data: fetchedProfile, isLoading, isError } = useGetContestantByEmailQuery(email, {
        skip: !email,
    })

    const profile = localProfile ?? fetchedProfile

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    <p className="text-sm text-gray-400">Checking your status...</p>
                </div>
            </div>
        )
    }

    if ((isError || !profile) && !localProfile) {
        return (
            <RegisterContestantForm
                email={email}
                onRegistered={(data) => setLocalProfile(data)} // ✅ switches to profile view instantly
            />
        )
    }

    return (
        <ContestantProfile
            email={email}
            profile={profile}
            onProfileUpdated={(data) => setLocalProfile(data)} // ✅ updates profile view instantly
        />
    )
}