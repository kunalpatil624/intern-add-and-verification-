import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, User, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "react-hot-toast";
import { login } from "../services/api";

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await login(formData);

            if (res.data.success) {
                localStorage.setItem("token", res.data.data.token);
                localStorage.setItem("admin", JSON.stringify(res.data.data.admin));
                toast.success("Login successful");
                navigate("/dashboard");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-6">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-600">
                        <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        NISH E SERVICE
                    </h1>
                    <p className="text-sm text-gray-600">Intern Management System</p>
                    <p className="text-xs text-gray-500">Admin Login</p>
                </div>

                {/* Card */}
                <div className="rounded-lg bg-white p-6 shadow-md">
                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Sign In
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-10 text-sm focus:border-blue-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-70"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>
                </div>

                {/* Verify Link */}
                <p className="mt-4 text-center text-sm text-gray-600">
                    Looking to verify a certificate?{" "}
                    <button
                        onClick={() => navigate("/verify")}
                        className="font-medium text-blue-600 hover:underline"
                    >
                        Click here
                    </button>
                </p>

                {/* Footer */}
                <p className="mt-6 text-center text-xs text-gray-500">
                    © 2026 NISH E SERVICE. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Login;
