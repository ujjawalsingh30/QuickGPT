import React from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Profile = () => {
  const { user, chats, navigate } = useAppContext();

  const totalMessages = chats.reduce(
    (sum, chat) => sum + (chat.messages?.length || 0),
    0
  );
  const generatedImages = chats.reduce(
    (sum, chat) =>
      sum + (chat.messages?.filter((m) => m.isImage)?.length || 0),
    0
  );

  return (
    <div className="flex-1 h-screen overflow-y-scroll p-6 pt-14 md:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Profile
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View your QuickGPT account details and usage summary.
          </p>
        </div>

        {/* User Card */}
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-[#80609F]/35 bg-white dark:bg-[#1e1726]/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={assets.user_icon}
              alt={user?.name}
              className="w-16 h-16 rounded-full border-2 border-purple-500/40"
            />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {user?.name}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user?.email}
              </p>
              <span className="inline-block mt-2 text-xs font-medium px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-[#57317C]/50 text-purple-700 dark:text-primary">
                {user?.credits ?? 0} Credits Available
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/credits")}
              className="px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Buy Credits
            </button>
            <button
              onClick={() => navigate("/settings")}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-white/15 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              Settings
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1e1726]/80">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Total Chats
            </p>
            <p className="text-2xl font-bold mt-1 text-purple-600 dark:text-primary">
              {chats.length}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1e1726]/80">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Total Messages
            </p>
            <p className="text-2xl font-bold mt-1 text-purple-600 dark:text-primary">
              {totalMessages}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1e1726]/80">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Images Generated
            </p>
            <p className="text-2xl font-bold mt-1 text-purple-600 dark:text-primary">
              {generatedImages}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
