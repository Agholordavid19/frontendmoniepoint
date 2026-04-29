// import React, {useState} from "react";
// import {useLoginMutation} from "../apis/fakeStoreApi.jsx";
//
// const Login = () => {
//
//     const userDetails = {
//         username : "",
//         password : ""
//     }
//
//     const [userProfile, setUserProfile] = useState(userDetails)
//     const [login, {isLoading}] = useLoginMutation();
//     const [Error, setError]= useState("");
//     function handleChange(e){
//         e.preventDefault()
//         const{name, value} = e.target
//         setUserProfile(prev => ({
//             ...prev, [name]: value
//         }))
//     }
//
//     async function handleSubmit(e) {
//         e.preventDefault()
//         try {
//             const {token} = await login(userProfile).unwrap();
//             if(!token) {
//                 setError("check your network");
//                 return;
//             }
//             console.log(token)
//             localStorage.setItem("token", token)
//         }catch (error) {
//             setError(error.getFunctionName())
//         }
//
//     }
//
//     return(
//         <form className="flex justify-center items-center h-screen bg-gray-100" onSubmit={handleSubmit}>
//             <div className="flex flex-col space-y-6 w-[40%] bg-white p-10 rounded-xl shadow-md">
//                 <div className="text-5xl font-bold text-center mb-10">Login</div>
//
//                 <div className="flex flex-col space-y-1">
//                     <label className="text-sm font-medium text-gray-700">Username</label>
//                     <input name="username" onChange={(e) => handleChange(e)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
//                 </div>
//
//                 <div className="flex flex-col space-y-1">
//                     <label className="text-sm font-medium text-gray-700">Password</label>
//                     <input onChange={e => handleChange(e)} name="password" type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
//                 </div>
//
//                 <button className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
//                     Login
//                 </button>
//             </div>
//         </form>
//     )
// }
//
// export default Login


import React, { useState } from "react";
import { useLoginMutation } from "../apis/fakeStoreApi.jsx";
import {useNavigate} from "react-router";


const Login = () => {
    const [userProfile, setUserProfile] = useState({ username: "", password: "" });
    const [login, { isLoading }] = useLoginMutation();
    const [error, setError] = useState("");
    const navigate = useNavigate();

    function handleChange(e) {
        const { name, value } = e.target;
        setUserProfile(prev => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        console.log("Submitting:", userProfile);
        setError("");
        try {
            const { token } = await login(userProfile).unwrap();
            if(!token){
                setError("check your network")
                setTimeout(() => {setError("")}, 3000)
            }
            localStorage.setItem("token", token);
            navigate("/product")
            console.log("Login successful, token saved");
        } catch (err) {
            setError("Invalid username or password");
        }
    }

    return (
        <form className="flex justify-center items-center h-screen bg-gray-100" onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-6 w-[40%] bg-white p-10 rounded-xl shadow-md">
                <div className="text-5xl font-bold text-center mb-10">Login</div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">Username</label>
                    <input
                        name="username"
                        value={userProfile.username}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">Password</label>
                    <input
                        name="password"
                        type="password"
                        value={userProfile.password}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    disabled={isLoading}
                    className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {isLoading ? "Logging in..." : "Login"}
                </button>
            </div>
        </form>
    );
};

export default Login;