import { useState } from "react";
import {useSignupMutation} from "../apis/fakeStoreApi.jsx";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
    const navigate = useNavigate();
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [year, setYear] = useState("")
    const [lga, setLga] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [serverError, setServerError] = useState("")
    const [success, setSuccess] = useState(false)

    const [signup, { isLoading }] = useSignupMutation()

    const showEmail = name.trim().length >= 3
    const showPhone = showEmail && email.includes("@") && email.includes(".")
    const showYear = showPhone && phone.length === 14
    const showLga = showYear && year >= 1900 && year <= 2025 && (2025 - year) >= 18
    const showPasswordField = showLga && lga !== ""
    const showSubmit = showPasswordField && password.length >= 6

    const handleSubmit = async (e) => {
        e.preventDefault()
        setServerError("")

        try {
            await signup({
                name: name,
                email: email,
                phoneNumber: phone,
                year: year,
                localGovernmentArea: lga,
                password: password,
            }).unwrap()

            setSuccess(true)
        } catch (error) {
            setServerError(error?.data?.message || "Something went wrong, please try again")
        }
    }

    if (success) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center border border-emerald-100">
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
                    <p className="text-gray-500 text-sm mb-6">
                        Your voter account has been created. You can now log in.
                    </p>
                    <button
                        onClick={() => navigate("/login")}
                        className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
                    >
                        Log in Page
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center p-6">
            <div className="w-full max-w-lg">

                {/* header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-2xl mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Voter Registration</h1>
                    <p className="text-gray-500 text-sm mt-1">Delta State Electoral Commission</p>
                </div>

                {/* form card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">

                    {serverError && (
                        <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                            {serverError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* full name - always visible */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. David Agholord"
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        {/* email - shows after name is filled */}
                        {showEmail && (
                            <div className="flex flex-col gap-1.5 animate-fadeIn">
                                <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="e.g. david@example.com"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    autoFocus
                                />
                            </div>
                        )}

                        {/* phone - shows after email is filled */}
                        {showPhone && (
                            <div className="flex flex-col gap-1.5 animate-fadeIn">
                                <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                    Phone Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+2348012345678"
                                    maxLength={14}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    autoFocus
                                />
                                <p className="text-xs text-gray-400">Format: +234 followed by 10 digits</p>
                            </div>
                        )}

                        {/* year of birth - shows after phone is filled */}
                        {showYear && (
                            <div className="flex flex-col gap-1.5 animate-fadeIn">
                                <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                    Year of Birth <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    value={year}
                                    onChange={(e) => setYear(Number(e.target.value))}
                                    placeholder="e.g. 1990"
                                    min={1900}
                                    max={2025}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    autoFocus
                                />
                            </div>
                        )}

                        {/* lga - shows after year is filled */}
                        {showLga && (
                            <div className="flex flex-col gap-1.5 animate-fadeIn">
                                <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                    Local Government Area <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={lga}
                                    onChange={(e) => setLga(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 cursor-pointer"
                                    autoFocus
                                >
                                    <option value="">— Select your LGA —</option>
                                    <option value="ANIOCHA_NORTH">Aniocha North</option>
                                    <option value="ANIOCHA_SOUTH">Aniocha South</option>
                                    <option value="BOMADI">Bomadi</option>
                                    <option value="BURUTU">Burutu</option>
                                    <option value="ETHIOPE_EAST">Ethiope East</option>
                                    <option value="ETHIOPE_WEST">Ethiope West</option>
                                    <option value="IKA_NORTH_EAST">Ika North East</option>
                                    <option value="IKA_SOUTH">Ika South</option>
                                    <option value="ISOKO_NORTH">Isoko North</option>
                                    <option value="ISOKO_SOUTH">Isoko South</option>
                                    <option value="NDOKWA_EAST">Ndokwa East</option>
                                    <option value="NDOKWA_WEST">Ndokwa West</option>
                                    <option value="OKPE">Okpe</option>
                                    <option value="OSHIMILI_NORTH">Oshimili North</option>
                                    <option value="OSHIMILI_SOUTH">Oshimili South</option>
                                    <option value="PATANI">Patani</option>
                                    <option value="SAPELE">Sapele</option>
                                    <option value="UDU">Udu</option>
                                    <option value="UGHELLI_NORTH">Ughelli North</option>
                                    <option value="UGHELLI_SOUTH">Ughelli South</option>
                                    <option value="UKWUANI">Ukwuani</option>
                                    <option value="UVWIE">Uvwie</option>
                                    <option value="WARRI_CENTRAL">Warri Central</option>
                                    <option value="WARRI_NORTH">Warri North</option>
                                    <option value="WARRI_SOUTH">Warri South</option>
                                    <option value="WARRI_SOUTH_WEST">Warri South West</option>
                                </select>
                            </div>
                        )}

                        {/* password - shows after lga is selected */}
                        {showPasswordField && (
                            <div className="flex flex-col gap-1.5 animate-fadeIn">
                                <label className="text-xs font-semibold tracking-widest uppercase text-emerald-700">
                                    Password <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Minimum 6 characters"
                                        className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                        autoFocus
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                                    >
                                        {showPassword ? (
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* submit button - only shows when everything is filled */}
                        {showSubmit && (
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="mt-2 w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-sm animate-fadeIn flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Registering...
                                    </>
                                ) : "Create Voter Account"}
                            </button>
                        )}

                        <p className="text-center text-xs text-gray-400">
                            Already registered?{" "}
                            <a href="/login" className="text-emerald-600 font-semibold hover:underline">Log in here</a>
                        </p>

                    </form>
                </div>

                <p className="text-center text-xs text-gray-400 mt-6">
                    Delta State Electoral Commission &copy; 2025
                </p>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease both;
                }
            `}</style>
        </div>
    )
}