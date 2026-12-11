import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Settings = () => {
  const { theme, setTheme, navigate, setToken, axios, token } = useAppContext();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      return toast.error("New password must be at least 6 characters");
    }
    if (newPassword !== confirmPassword) {
      return toast.error("New passwords do not match");
    }

    try {
      setUpdatingPassword(true);
      const { data } = await axios.post(
        "/api/user/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: token } }
      );
      if (data.success) {
        toast.success(data.message);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    toast.success("Logged out successfully");
  };

  return (
    <div className="flex-1 h-screen overflow-y-scroll p-6 pt-14 md:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Settings
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Customize your QuickGPT appearance, password, and account preferences.
          </p>
        </div>

        {/* Appearance */}
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-[#80609F]/35 bg-white dark:bg-[#1e1726]/90 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Appearance
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                Dark Mode
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Switch between light and dark workspace themes.
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={theme === "dark"}
                onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
              />
              <div className="w-11 h-6 bg-gray-300 dark:bg-gray-700 rounded-full peer-checked:bg-purple-600 transition-colors" />
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
            </label>
          </div>
        </div>

        {/* Change Password */}
        <form
          onSubmit={handlePasswordChange}
          className="p-6 rounded-2xl border border-gray-200 dark:border-[#80609F]/35 bg-white dark:bg-[#1e1726]/90 space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Change Password
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Update your account password (minimum 6 characters).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPasswords((prev) => !prev)}
              className="text-xs font-medium text-purple-600 dark:text-primary hover:underline cursor-pointer"
            >
              {showPasswords ? "Hide" : "Show"}
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Current Password
              </label>
              <input
                type={showPasswords ? "text" : "password"}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  New Password
                </label>
                <input
                  type={showPasswords ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Confirm New Password
                </label>
                <input
                  type={showPasswords ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 dark:focus:border-purple-400"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={updatingPassword}
            className="px-5 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            {updatingPassword ? "Updating..." : "Update Password"}
          </button>
        </form>

        {/* Quick Links */}
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-[#80609F]/35 bg-white dark:bg-[#1e1726]/90 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Workspace &amp; Support
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <button
              onClick={() => navigate("/credits")}
              className="p-3 rounded-xl border border-gray-200 dark:border-white/10 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <p className="font-medium">Purchase Credits</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                View Basic, Pro &amp; Premium plans
              </p>
            </button>
            <button
              onClick={() => navigate("/community")}
              className="p-3 rounded-xl border border-gray-200 dark:border-white/10 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <p className="font-medium">Community Gallery</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Browse published AI images
              </p>
            </button>
            <button
              onClick={() => navigate("/faq")}
              className="p-3 rounded-xl border border-gray-200 dark:border-white/10 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <p className="font-medium">Help &amp; FAQ</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Answers to common questions
              </p>
            </button>
            <button
              onClick={() => navigate("/privacy-policy")}
              className="p-3 rounded-xl border border-gray-200 dark:border-white/10 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <p className="font-medium">Privacy Policy</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                How your data is handled
              </p>
            </button>
          </div>
        </div>

        {/* Session */}
        <div className="p-6 rounded-2xl border border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/15 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-red-700 dark:text-red-400">
              Sign Out
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Log out of your QuickGPT session on this device.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
