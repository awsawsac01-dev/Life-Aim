"use client";

import Lottie from "lottie-react";
import authAnimation from "@/public/animations/login3.json";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/app/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [isAdminSignup, setIsAdminSignup] = useState(false);
  const [role, setRole] = useState<"client" | "owner">("client");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    setIsLoading(true);

    try {
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        throw new Error("All fields are required");
      }

      if (formData.password.length < 8) {
        throw new Error("Password must be at least 8 characters");
      }

      if (formData.password !== formData.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      await signup(formData.email, formData.password, formData.name, role);

      if (role === "client") {
        router.push("/dashboard/client");
      } else {
        router.push("/dashboard/owner");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf7ff] to-white flex items-center justify-center px-4 py-10 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-200 blur-3xl opacity-20 rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-200 blur-3xl opacity-20 rounded-full"></div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-10 items-center relative z-10">
        <div className="hidden lg:flex flex-col justify-center -ml-16 w-full max-w-3xl">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="LifeAim Logo"
              className="w-16 h-16 object-contain"
            />

            <div className="text-4xl font-extrabold text-black tracking-tight">
              LifeAim
            </div>
          </div>

          <h1 className="text-6xl font-extrabold leading-[0.95] mt-10 tracking-tight">
            <span className="text-black">Wel</span>
            <span className="text-orange-500">come</span>

            <span className="inline-block w-6"></span>

            <span className="text-zinc-800">Back</span>
            <span className="text-orange-500"> !</span>
          </h1>

          <p className="text-gray-600 text-L leading-relaxed mt-7 max-w-2xl">
            Access your dashboard, manage your rewards, products and business
            growth journey with LifeAim using a modern premium platform
            experience.
          </p>

          <div className="-mt-20 w-full max-w-2xl">
            <Lottie
              animationData={authAnimation}
              loop={true}
              className="w-full h-[500px]"
            />
          </div>
        </div>

        <div className="w-full max-w-md mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />

            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-[32px] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
            <div
              key={isAdminSignup ? "admin" : "client"}
              className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
            >
              <h2 className="text-4xl font-bold text-black mt-2 leading-tight">
                {isAdminSignup ? (
                  <>
                    Admin
                    <br />
                    Registration
                  </>
                ) : (
                  <>
                    Create your
                    <br />
                    account
                  </>
                )}
              </h2>

              <p className="text-gray-500 mt-4 leading-relaxed">
                {isAdminSignup
                  ? "Register securely to manage your business platform."
                  : "Start your premium business journey with LifeAim."}
              </p>
            </div>

            {error && (
              <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-500">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className={`space-y-5 mt-8 transition-all duration-500 ${
                isAdminSignup
                  ? "animate-in fade-in slide-in-from-right-4"
                  : "animate-in fade-in slide-in-from-left-4"
              }`}
            >
              <div>
                <label className="text-sm font-medium text-black block mb-2">
                  Full Name
                </label>

                <Input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="h-11 rounded-2xl border border-gray-300 !bg-white text-black shadow-none outline-none placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-black block mb-2">
                  Email Address
                </label>

                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="h-11 rounded-2xl border border-gray-300 !bg-white text-black shadow-none outline-none placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-black block mb-2">
                  Password
                </label>

                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="h-11 rounded-2xl border border-gray-300 !bg-white text-black shadow-none outline-none placeholder:text-gray-400 pr-12 focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:border-orange-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-black block mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="h-11 rounded-2xl border border-gray-300 !bg-white text-black shadow-none outline-none placeholder:text-gray-400 pr-12 focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:border-orange-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-2xl bg-black hover:bg-orange-500 hover:scale-[1.01] active:scale-[0.99] text-white text-sm font-semibold transition duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating Account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsAdminSignup(!isAdminSignup);

                  setRole(isAdminSignup ? "client" : "owner");
                }}
                className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-all duration-300 hover:underline"
              >
                {isAdminSignup ? "Back to Client Signup" : "Sign up as Admin"}
              </button>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/auth/signin"
                className="text-orange-500 hover:underline font-semibold"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
