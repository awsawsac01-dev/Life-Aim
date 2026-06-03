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

export default function SigninPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [role, setRole] = useState<"client" | "owner">("client");
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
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
      if (!formData.email || !formData.password) {
        throw new Error("Email and password are required");
      }

      await login(formData.email, formData.password, role);

      if (role === "client") {
        router.push("/dashboard/client");
      } else {
        router.push("/dashboard/owner");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf7ff] to-white flex items-center justify-center px-4 py-10 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-200 blur-3xl opacity-20 rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-200 blur-3xl opacity-20 rounded-full"></div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-15 items-center relative z-10">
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

          <div className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-sm">
            <div
              key={isAdminLogin ? "admin" : "client"}
              className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
            >
              <h2 className="text-4xl font-bold text-black mt-6 leading-tight">
                {isAdminLogin ? (
                  <>
                    Admin
                    <br />
                    Login Portal
                  </>
                ) : (
                  <>
                    Login to
                    <br />
                    your account
                  </>
                )}
              </h2>

              <p className="text-gray-500 mt-4 leading-relaxed">
                {isAdminLogin
                  ? "Securely manage your business platform ."
                  : "Continue your business journey with LifeAim."}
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
                isAdminLogin
                  ? "animate-in fade-in slide-in-from-right-4"
                  : "animate-in fade-in slide-in-from-left-4"
              }`}
            >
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

              <div className="flex items-center justify-between pt-1 text-sm">
                <label className="flex items-center gap-2 text-gray-500 select-none">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 accent-black"
                  />
                  Remember me
                </label>

                <Link
                  href="#"
                  className="text-gray-500 hover:text-black transition"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-2xl bg-black hover:bg-orange-500 text-white text-sm font-semibold transition duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing In...
                  </div>
                ) : isAdminLogin ? (
                  "Sign In "
                ) : (
                  "Sign In "
                )}
              </Button>
            </form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsAdminLogin(!isAdminLogin);
                  setRole(isAdminLogin ? "client" : "owner");
                }}
                className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-all duration-300 hover:underline"
              >
                {isAdminLogin ? "Back to Client Login" : "Sign in as Admin"}
              </button>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-orange-500 hover:underline font-semibold"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
