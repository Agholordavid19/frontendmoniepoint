import { useState } from "react"
import { Link } from "react-router-dom"

const features = [
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
            </svg>
        ),
        title: "Generate Voting ID",
        description: "Get your unique voter ID to participate in the election. Quick, secure, and tied to your registered profile.",
        link: "/generateid",
        label: "Get your ID",
        color: "emerald",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
        title: "Become a Contestant",
        description: "Register as a candidate and present yourself to voters across Delta State. File your candidacy today.",
        link: "/contestant",
        label: "File candidacy",
        color: "blue",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Cast Your Vote",
        description: "Use your voter ID to securely cast your ballot. Every vote counts in shaping the future of Delta State.",
        link: "/vote",
        label: "Vote now",
        color: "amber",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
        title: "Live Results",
        description: "Track real-time election results as votes are counted. Transparent, live, and publicly accessible.",
        link: "/results",
        label: "View results",
        color: "purple",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
        title: "View Contestants",
        description: "Browse all registered candidates, read their manifestos, and make an informed voting decision.",
        link: "/contestants",
        label: "Browse candidates",
        color: "rose",
    },
    {
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
        ),
        title: "Help & Support",
        description: "Need assistance? Contact the Delta State Electoral Commission for guidance on the voting process.",
        link: "/support",
        label: "Get help",
        color: "slate",
    },
]

const colorMap = {
    emerald: {
        bg: "bg-emerald-50",
        icon: "text-emerald-600",
        badge: "bg-emerald-600",
        border: "hover:border-emerald-300",
    },
    blue: {
        bg: "bg-blue-50",
        icon: "text-blue-600",
        badge: "bg-blue-600",
        border: "hover:border-blue-300",
    },
    amber: {
        bg: "bg-amber-50",
        icon: "text-amber-600",
        badge: "bg-amber-600",
        border: "hover:border-amber-300",
    },
    purple: {
        bg: "bg-purple-50",
        icon: "text-purple-600",
        badge: "bg-purple-600",
        border: "hover:border-purple-300",
    },
    rose: {
        bg: "bg-rose-50",
        icon: "text-rose-600",
        badge: "bg-rose-600",
        border: "hover:border-rose-300",
    },
    slate: {
        bg: "bg-slate-50",
        icon: "text-slate-600",
        badge: "bg-slate-600",
        border: "hover:border-slate-300",
    },
}

const stats = [
    { label: "Registered Voters", value: "1.2M+" },
    { label: "LGAs Covered", value: "25" },
    { label: "Polling Units", value: "4,800+" },
    { label: "Candidates", value: "320+" },
]

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">

            {/* navbar */}
            <nav className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-50 shadow-sm">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm leading-tight">Delta INEC</p>
                            <p className="text-xs text-gray-400 leading-tight">Electoral Commission</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login"
                              className="text-sm text-gray-600 hover:text-gray-900 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                            Log in
                        </Link>
                        <Link to="/signup"
                              className="text-sm bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors">
                            Register
                        </Link>
                    </div>
                </div>
            </nav>

            {/* hero */}
            <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
                <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wide uppercase">
                    2025 Delta State General Election
                </span>
                <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-5">
                    Your Vote,{" "}
                    <span className="text-emerald-600">Your Voice</span>
                </h1>
                <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                    Participate in the 2025 Delta State General Election. Register, get your voter ID, and make your voice heard.
                </p>
                <div className="flex items-center justify-center gap-4 flex-wrap">
                    <Link to="/contestant"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors shadow-lg shadow-emerald-200">
                        Register to Contest
                    </Link>
                    <Link to="/generateid"
                          className="bg-white hover:bg-gray-50 text-gray-800 font-semibold px-7 py-3.5 rounded-xl text-sm border border-gray-200 transition-colors">
                        Generate Voting ID
                    </Link>
                </div>
            </section>

            {/* stats bar */}
            <section className="max-w-5xl mx-auto px-6 mb-20">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
                    {stats.map((stat) => (
                        <div key={stat.label} className="px-6 py-5 text-center">
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* feature cards */}
            <section className="max-w-6xl mx-auto px-6 pb-24">
                <div className="text-center mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Everything you need</h2>
                    <p className="text-gray-400 text-sm">All election services in one place</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((feature) => {
                        const c = colorMap[feature.color]
                        return (
                            <Link
                                key={feature.title}
                                to={feature.link}
                                className={`bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4 transition-all duration-200 hover:shadow-md ${c.border} hover:-translate-y-0.5`}
                            >
                                <div className={`w-12 h-12 ${c.bg} ${c.icon} rounded-xl flex items-center justify-center`}>
                                    {feature.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                                </div>
                                <div className={`self-start text-xs font-semibold text-white ${c.badge} px-3 py-1.5 rounded-lg`}>
                                    {feature.label} →
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* cta banner */}
            <section className="max-w-6xl mx-auto px-6 pb-24">
                <div className="bg-emerald-600 rounded-2xl p-10 text-center">
                    <h2 className="text-2xl font-bold text-white mb-3">Ready to participate?</h2>
                    <p className="text-emerald-100 text-sm mb-7 max-w-md mx-auto">
                        Create your voter account today and be part of the decision that shapes Delta State's future.
                    </p>
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <Link to="/register"
                              className="bg-white text-emerald-700 font-semibold px-6 py-3 rounded-xl text-sm hover:bg-emerald-50 transition-colors">
                            Create Account
                        </Link>
                        <Link to="/login"
                              className="border border-emerald-400 text-white font-semibold px-6 py-3 rounded-xl text-sm hover:bg-emerald-700 transition-colors">
                            Already registered? Log in
                        </Link>
                    </div>
                </div>
            </section>

            {/* footer */}
            <footer className="border-t border-gray-100 bg-white py-8 px-6 text-center">
                <p className="text-xs text-gray-400">
                    Delta State Electoral Commission &copy; 2025 &mdash; All rights reserved
                </p>
            </footer>
        </div>
    )
}