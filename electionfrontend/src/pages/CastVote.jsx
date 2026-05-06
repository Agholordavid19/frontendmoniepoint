
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useGetContestantsByPositionQuery, useCastVoteMutation } from "../apis/fakeStoreApi"

const STEPS = [
    { key: "governor",        label: "Governor",       field: "governorEmail" },
    { key: "deputy_governor", label: "Deputy Governor",field: "deputyGovernorEmail" },
    { key: "speaker",         label: "Speaker",        field: "speakerEmail" },
    { key: "deputy_speaker",  label: "Deputy Speaker", field: "deputySpeakerEmail" },
]

const STEP_COLORS = [
    { bg: "bg-emerald-600", light: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-500" },
    { bg: "bg-blue-600",    light: "bg-blue-50",    text: "text-blue-700",    border: "border-blue-500" },
    { bg: "bg-amber-500",   light: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-500" },
    { bg: "bg-purple-600",  light: "bg-purple-50",  text: "text-purple-700",  border: "border-purple-500" },
]

function ContestantCard({ contestant, selected, onSelect, color }) {
    const initials = contestant.name
        ? contestant.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
        : "??"
    const isSelected = selected?.email === contestant.email

    return (
        <button
            onClick={() => onSelect(contestant)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all duration-150 text-left ${
                isSelected
                    ? `${color.light} ${color.border} shadow-sm`
                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"
            }`}
        >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                isSelected ? `${color.bg} text-white` : "bg-gray-100 text-gray-600"
            }`}>
                {initials}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{contestant.name ?? "Unknown"}</p>
                <p className="text-xs text-gray-400 mt-0.5">{contestant.party ?? "Independent"}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                isSelected ? `${color.bg} border-transparent` : "border-gray-300"
            }`}>
                {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </div>
        </button>
    )
}
function PositionStep({ step, color, selected, onSelect }) {
    const { data: contestants, isLoading, isError } = useGetContestantsByPositionQuery(step.key)

    if (isLoading) {
        return (
            <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />
                ))}
            </div>
        )
    }

    if (isError || !contestants || contestants.length === 0) {
        return (
            <div className="text-center py-8 text-sm text-gray-400">
                No contestants registered for this position.
            </div>
        )
    }

    return (
        <div className="space-y-3">
            {contestants.map((c, i) => (
                <ContestantCard
                    key={c.email ?? i}
                    contestant={c}
                    selected={selected}
                    onSelect={onSelect}
                    color={color}
                />
            ))}
        </div>
    )
}

function VoteSummary({ selections }) {
    return (
        <div className="space-y-3">
            {STEPS.map((step, i) => {
                const color = STEP_COLORS[i]
                const pick = selections[step.key]
                return (
                    <div key={step.key} className="flex items-center gap-4 px-5 py-4 bg-white rounded-2xl border border-gray-100">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0 ${color.bg}`}>
                            {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-400 font-medium">{step.label}</p>
                            <p className="text-sm font-semibold text-gray-900 truncate">{pick?.name ?? "—"}</p>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${color.light} ${color.text}`}>
                            {pick?.party ?? "—"}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

export default function CastVotePage() {
    const navigate = useNavigate()
    const email = sessionStorage.getItem("email")
    const [castVote, { isLoading: isSubmitting }] = useCastVoteMutation()

    const [selections, setSelections] = useState({})
    const [currentStep, setCurrentStep] = useState(0)
    const [voted, setVoted] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const step = STEPS[currentStep]
    const color = STEP_COLORS[currentStep] ?? STEP_COLORS[0]
    const currentSelection = selections[step?.key]
    const allSelected = STEPS.every(s => selections[s.key])
    const isReviewStep = currentStep === 4

    const handleSelect = (contestant) => {
        setSelections(prev => ({ ...prev, [step.key]: contestant }))
    }

    const handleNext = () => {
        if (currentStep <= STEPS.length) setCurrentStep(prev => prev + 1)
    }

    const handleBack = () => {
        if (currentStep > 0) setCurrentStep(prev => prev - 1)
    }

    const handleSubmit = async () => {
        setErrorMsg("")
        try {
            await castVote({
                email,
                governorEmail:       selections.governor?.email,
                deputyGovernorEmail: selections.deputy_governor?.email,
                speakerEmail:        selections.speaker?.email,
                deputySpeakerEmail:  selections.deputy_speaker?.email,
            }).unwrap()
            setVoted(true)
        } catch (err) {
            setErrorMsg(err?.data?.message || "Something went wrong. Please try again.")
        }
    }

    if (voted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4">
                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 w-full max-w-md text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Vote Cast!</h2>
                    <p className="text-sm text-gray-400 mb-6">
                        Your vote has been recorded for the 2025 Delta State General Election.
                    </p>
                    <VoteSummary selections={selections} />
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4 py-10">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 w-full max-w-lg">

                {/* header */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div className="flex-1">
                        <p className="font-bold text-gray-900 text-sm">Delta INEC</p>
                        <p className="text-xs text-gray-400">Cast Your Vote — 2025 Election</p>
                    </div>
                    {/* ✅ dashboard escape hatch */}
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 font-medium border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray.50 transition-colors shrink-0"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Dashboard
                    </button>
                </div>

                {/* step progress */}
                <div className="flex items-center gap-2 mb-8">
                    {STEPS.map((s, i) => {
                        const done = i < currentStep || isReviewStep
                        const active = i === currentStep
                        const c = STEP_COLORS[i]
                        return (
                            <div key={s.key} className="flex-1 flex flex-col items-center gap-1">
                                <div className={`w-full h-1.5 rounded-full transition-all duration-300 ${
                                    done || active ? c.bg : "bg-gray-100"
                                }`} />
                                <span className={`text-xs font-medium transition-colors ${
                                    active ? c.text : done ? "text-gray-500" : "text-gray-300"
                                }`}>
                                    {s.label.split(" ")[0]}
                                </span>
                            </div>
                        )
                    })}
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <div className={`w-full h-1.5 rounded-full transition-all duration-300 ${
                            isReviewStep ? "bg-emerald-600" : "bg-gray-100"
                        }`} />
                        <span className={`text-xs font-medium ${
                            isReviewStep ? "text-emerald-700" : "text-gray-300"
                        }`}>
                            Review
                        </span>
                    </div>
                </div>

                {/* step title */}
                <div className="mb-6">
                    {!isReviewStep ? (
                        <>
                            <h2 className="text-xl font-bold text-gray-900">Select {step.label}</h2>
                            <p className="text-xs text-gray-400 mt-0.5">
                                Choose one candidate for {step.label}
                            </p>
                        </>
                    ) : (
                        <>
                            <h2 className="text-xl font-bold text-gray-900">Review Your Votes</h2>
                            <p className="text-xs text-gray-400 mt-0.5">Confirm your selections before submitting</p>
                        </>
                    )}
                </div>

                {/* content */}
                {!isReviewStep ? (
                    <PositionStep
                        step={step}
                        color={color}
                        selected={currentSelection}
                        onSelect={handleSelect}
                    />
                ) : (
                    <VoteSummary selections={selections} />
                )}

                {errorMsg && (
                    <p className="mt-4 text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{errorMsg}</p>
                )}

                {/* navigation */}
                <div className="flex gap-3 mt-8">
                    {currentStep > 0 && (
                        <button
                            onClick={handleBack}
                            className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                        >
                            Back
                        </button>
                    )}

                    {!isReviewStep ? (
                        <button
                            onClick={handleNext}
                            disabled={!currentSelection}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                        >
                            {currentStep === 3 ? "Review Votes" : "Next"}
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting || !allSelected}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                    </svg>
                                    Submitting...
                                </span>
                            ) : "Submit Vote"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}