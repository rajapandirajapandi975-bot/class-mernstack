import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
import { jwtDecode } from "jwt-decode";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const registerdata = location.state;

    const [formdata, setFormdata] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const print = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post("/api/auth/login", formdata);

            if (response.data.success === true) {
                localStorage.setItem("token", response.data.token);

                const decoded = jwtDecode(response.data.token);

                if (decoded.role === "admin") {
                    alert("Login Success");
                    navigate("/admin/dashboard", {
                        state: response.data.user
                    });
                } else if (decoded.role === "user") {
                    alert("Login Success");
                    navigate("/dashboard", {
                        state: response.data.user
                    });
                } else {
                    console.log("Invalid Role");
                }

                console.log(decoded);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    function handlechange(e) {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }

    return (
        <div className="relative min-h-screen flex justify-center items-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-4 py-12">

            {/* Background decorations */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>

            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>

            <div className="absolute top-1/3 right-10 w-40 h-40 bg-fuchsia-500/20 rounded-full blur-3xl"></div>

            {/* Login Card */}
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/50">

                {/* Heading */}
                <div className="text-center mb-10">

                    <div className="w-14 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mb-6"></div>

                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-500 mt-3 text-sm sm:text-base">
                        Login to continue managing your projects.
                    </p>

                </div>

                <form onSubmit={print}>

                    {/* Email */}
                    <div className="mb-7">

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            placeholder="Enter your email"
                            required
                            type="email"
                            name="email"
                            value={formdata.email}
                            onChange={handlechange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 hover:border-indigo-300"
                        />

                    </div>

                    {/* Password */}
                    <div className="mb-9">

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                placeholder="Enter your password"
                                required
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formdata.password}
                                onChange={handlechange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 pr-20 text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 hover:border-indigo-300"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-indigo-600 hover:text-purple-700 transition-colors"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="group w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login →"}
                    </button>

                </form>

                {/* Register Link */}
                <div className="text-center mt-8">

                    <p className="text-sm text-gray-500">
                        Don't have an account?

                        <button
                            type="button"
                            onClick={() => navigate("/register")}
                            className="ml-2 font-bold text-indigo-600 hover:text-purple-700 transition-colors"
                        >
                            Create Account
                        </button>
                    </p>

                </div>

                {/* Footer */}
                <div className="mt-7 pt-5 border-t border-gray-100 text-center">

                    <p className="text-xs text-gray-400">
                        © 2026 Project Management System. All rights reserved.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;