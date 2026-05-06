
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLoginMutation } from "../apis/fakeStoreApi"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMsg, setErrorMsg] = useState("")

    const [login, { isLoading }] = useLoginMutation()
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMsg("")
        try {
            await login({ email, password }).unwrap()
            sessionStorage.setItem("email", email)
            navigate("/dashboard")
        } catch (err) {
            setErrorMsg("Wrong email or password. Please try again.")
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center px-4">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 w-full max-w-md">

                <div className="flex items-center gap-3 mb-8">
                    <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900 text-sm">Delta INEC</p>
                        <p className="text-xs text-gray-400">Electoral Commission</p>
                    </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome back</h2>
                <p className="text-sm text-gray-400 mb-6">Log in to your voter account</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1.5">Email address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1.5">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    {errorMsg && (
                        <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{errorMsg}</p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                    >
                        {isLoading ? "Logging in..." : "Log in"}
                    </button>
                </form>

                <p className="text-xs text-gray-400 text-center mt-6">
                    Don't have an account?{" "}
                    <a href="/signup" className="text-emerald-600 font-medium hover:underline">Register here</a>
                </p>
            </div>
        </div>
    )
}