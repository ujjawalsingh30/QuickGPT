import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { axios, setToken, theme, setTheme } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = state === "login" ? "/api/user/login" : "/api/user/register";

    try {
      setSubmitting(true);
      const { data } = await axios.post(url, { name, email, password });
      if (data.success) {
        setToken(data.token);
        localStorage.setItem("token", data.token);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col justify-between bg-gray-50 dark:bg-gradient-to-b dark:from-[#1b1622] dark:to-[#000000] text-gray-900 dark:text-white px-4 py-6 sm:px-6 lg:px-8">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full bg-gradient-to-r from-[#A456F7]/25 to-[#3D81F6]/25 blur-3xl" />

      {/* Top Bar */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-primary transition-colors"
        >
          <span>&larr;</span>
          <span>Back to Home</span>
        </Link>
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
          className="p-2 rounded-lg border border-gray-200 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <img
            src={assets.theme_icon}
            alt=""
            className="w-4 h-4 not-dark:invert"
          />
        </button>
      </div>

      {/* Main Auth Card */}
      <div className="relative z-10 max-w-4xl w-full mx-auto my-8 grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-gray-200 dark:border-[#80609F]/35 bg-white dark:bg-[#16121b]/95 shadow-2xl">
        {/* Left Branding Panel */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-[#241338] via-[#1c1429] to-[#0f172a] text-white relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#A456F7]/25 blur-2xl" />
          <div className="relative z-10 space-y-6">
            <img src={assets.logo_full} alt="QuickGPT" className="h-8 w-auto" />
            <div className="space-y-3 pt-4">
              <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-purple-200 border border-white/15">
                AI Chat &amp; Image Studio
              </span>
              <h2 className="text-2xl font-bold leading-snug">
                {state === "login"
                  ? "Welcome back to your AI workspace."
                  : "Create your account and start building."}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                Chat with Gemini, generate custom AI images, and manage all your
                conversations from one unified dashboard.
              </p>
            </div>
          </div>

          <ul className="relative z-10 space-y-2.5 text-xs text-gray-200 pt-8 border-t border-white/10">
            <li className="flex items-center gap-2">
              <span className="text-purple-400">&#10003;</span>
              <span>20 free credits included on sign-up</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-purple-400">&#10003;</span>
              <span>Instant Markdown &amp; code syntax highlighting</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-purple-400">&#10003;</span>
              <span>Share AI artwork to the Community Gallery</span>
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-7 sm:p-10 flex flex-col justify-center">
          <div className="md:hidden mb-6 flex justify-center">
            <img
              src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
              alt="QuickGPT"
              className="h-7 w-auto"
            />
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 mb-6">
            <button
              type="button"
              onClick={() => setState("login")}
              className={`py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                state === "login"
                  ? "bg-white dark:bg-[#57317C] text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setState("register")}
              className={`py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                state === "register"
                  ? "bg-white dark:bg-[#57317C] text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold">
              {state === "login" ? "Sign in to QuickGPT" : "Create an account"}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {state === "login"
                ? "Enter your credentials to access your dashboard."
                : "Get 20 free credits immediately after registration."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {state === "register" && (
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Full Name
                </label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400 transition-colors"
                  type="text"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Email Address
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400 transition-colors"
                type="email"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pr-16 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400 transition-colors"
                  type={showPassword ? "text" : "password"}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-primary cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 mt-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer shadow-md shadow-purple-500/20"
            >
              {submitting
                ? state === "register"
                  ? "Creating Account..."
                  : "Signing In..."
                : state === "register"
                ? "Create Account"
                : "Login"}
            </button>
          </form>

          <p className="mt-5 text-[11px] text-center text-gray-500 dark:text-gray-400">
            By continuing, you agree to our{" "}
            <Link
              to="/terms"
              className="text-purple-600 dark:text-primary hover:underline"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy-policy"
              className="text-purple-600 dark:text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="relative z-10 text-center text-xs text-gray-500 dark:text-gray-500">
        &copy; {new Date().getFullYear()} QuickGPT
      </div>
    </div>
  );
};

export default Login;
