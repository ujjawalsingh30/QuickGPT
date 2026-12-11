import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import moment from "moment";
import toast from "react-hot-toast";

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  const {
    chats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    navigate,
    user,
    createNewChat,
    axios,
    setChats,
    fetchUsersChats,
    setToken,
    token,
  } = useAppContext();

  const [search, setSearch] = useState("");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [chatToDelete, setChatToDelete] = useState(null);
  const [deletingChat, setDeletingChat] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target)
      ) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setProfileMenuOpen(false);
    toast.success("Logged out successfully");
  };

  const goTo = (path) => {
    setProfileMenuOpen(false);
    setIsMenuOpen(false);
    navigate(path);
  };

  const confirmDeleteChat = async () => {
    if (!chatToDelete || deletingChat) return;
    try {
      setDeletingChat(true);
      const { data } = await axios.post(
        "/api/chat/delete",
        { chatId: chatToDelete._id },
        { headers: { Authorization: token } }
      );
      if (data.success) {
        setChats((prev) => prev.filter((chat) => chat._id !== chatToDelete._id));
        await fetchUsersChats();
        toast.success(data.message);
        setChatToDelete(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingChat(false);
    }
  };

  return (
    <div
      className={`flex flex-col h-screen min-w-72 p-5 dark:bg-gradient-to-b from-[#242424] to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-10 bg-white/95 dark:bg-[#16121b] ${
        !isMenuOpen && "max-md:-translate-x-full"
      }`}
    >
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
        alt="QuickGPT"
        className="w-full max-w-48 cursor-pointer"
        onClick={() => goTo("/")}
      />

      {/* New Chat Button */}
      <button
        onClick={createNewChat}
        className="flex justify-center items-center w-full py-2 mt-8 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer hover:opacity-95 transition-opacity"
      >
        <span className="mr-2 text-xl">+</span> New Chat
      </button>

      {/* Search Conversation */}
      <div className="flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/20 rounded-md">
        <img src={assets.search_icon} alt="" className="w-4 not-dark:invert" />
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder="Search Conversation"
          className="text-xs placeholder:text-gray-400 outline-none bg-transparent w-full"
        />
      </div>

      {/* Recent Chats */}
      {chats.length > 0 && <p className="pt-3 text-sm font-medium">Recent Chats</p>}
      <div className="flex-1 overflow-y-scroll mt-3 text-sm space-y-2.5">
        {chats
          .filter((chat) =>
            chat.messages[0]
              ? chat.messages[0]?.content
                  .toLowerCase()
                  .includes(search.toLowerCase())
              : chat.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((chat) => {
            const isSelected = selectedChat?._id === chat._id;
            return (
              <div
                onClick={() => {
                  navigate("/");
                  setSelectedChat(chat);
                  setIsMenuOpen(false);
                }}
                key={chat._id}
                className={`p-2 px-4 border rounded-md cursor-pointer flex justify-between items-center group transition-all ${
                  isSelected
                    ? "bg-purple-50 dark:bg-[#57317C]/45 border-purple-500 dark:border-purple-400 shadow-sm"
                    : "dark:bg-[#57317C]/10 border-gray-300 dark:border-[#80609F]/15 hover:border-purple-400/60 hover:bg-gray-50/70 dark:hover:bg-[#57317C]/20"
                }`}
              >
                <div className="min-w-0 pr-2 flex items-center gap-2.5">
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-300 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`truncate w-full ${
                        isSelected
                          ? "font-semibold text-purple-900 dark:text-white"
                          : ""
                      }`}
                    >
                      {chat.messages.length > 0
                        ? chat.messages[0].content.slice(0, 32)
                        : chat.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-[#B1A6C0]">
                      {moment(chat.updatedAt).fromNow()}
                    </p>
                  </div>
                </div>
                <img
                  onClick={(e) => {
                    e.stopPropagation();
                    setChatToDelete(chat);
                  }}
                  src={assets.bin_icon}
                  className="hidden group-hover:block w-4 shrink-0 cursor-pointer not-dark:invert"
                  alt="Delete"
                />
              </div>
            );
          })}
      </div>

      {/* Animated Profile Dropdown & Trigger */}
      <div ref={profileMenuRef} className="relative mt-4 pt-3 border-t border-gray-200 dark:border-white/10">
        {/* Animated Popover Menu */}
        <div
          className={`absolute bottom-full left-0 right-0 mb-2 rounded-lg bg-white dark:bg-[#1f1828] border border-gray-200 dark:border-[#80609F]/40 shadow-xl p-1.5 z-30 origin-bottom transition-all duration-200 ease-out ${
            profileMenuOpen
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 translate-y-2 pointer-events-none"
          }`}
        >
          {/* User Info Header */}
          <div className="px-3 py-2 border-b border-gray-100 dark:border-white/10 mb-1">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {user?.name}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
              {user?.email}
            </p>
          </div>

          {/* Credit Purchase Navigation */}
          <button
            type="button"
            onClick={() => goTo("/credits")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm hover:bg-purple-50 dark:hover:bg-[#57317C]/40 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <img
                src={assets.diamond_icon}
                alt=""
                className="w-4 dark:invert"
              />
              <span>Credits &amp; Plans</span>
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-[#57317C] text-purple-700 dark:text-primary">
              {user?.credits ?? 0}
            </span>
          </button>

          {/* Profile */}
          <button
            type="button"
            onClick={() => goTo("/profile")}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-purple-50 dark:hover:bg-[#57317C]/40 transition-colors cursor-pointer"
          >
            <img src={assets.user_icon} alt="" className="w-4 rounded-full" />
            <span>Profile</span>
          </button>

          {/* Settings */}
          <button
            type="button"
            onClick={() => goTo("/settings")}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-purple-50 dark:hover:bg-[#57317C]/40 transition-colors cursor-pointer"
          >
            <span className="w-4 text-center text-gray-500 dark:text-gray-300">
              &#9881;
            </span>
            <span>Settings</span>
          </button>

          {/* Community Images */}
          <button
            type="button"
            onClick={() => goTo("/community")}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-purple-50 dark:hover:bg-[#57317C]/40 transition-colors cursor-pointer"
          >
            <img
              src={assets.gallery_icon}
              alt=""
              className="w-4 not-dark:invert"
            />
            <span>Community Images</span>
          </button>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between px-3 py-2 rounded-md text-sm hover:bg-purple-50 dark:hover:bg-[#57317C]/40 transition-colors">
            <div className="flex items-center gap-2.5">
              <img
                src={assets.theme_icon}
                className="w-4 not-dark:invert"
                alt=""
              />
              <span>Dark Mode</span>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input
                onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
                type="checkbox"
                className="sr-only peer"
                checked={theme === "dark"}
              />
              <div className="w-9 h-5 bg-gray-300 dark:bg-gray-600 rounded-full peer-checked:bg-purple-600 transition-colors" />
              <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
            </label>
          </div>

          {/* Logout */}
          {user && (
            <button
              type="button"
              onClick={logout}
              className="w-full mt-1 pt-2 border-t border-gray-100 dark:border-white/10 flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
            >
              <img
                src={assets.logout_icon}
                alt=""
                className="w-4 not-dark:invert"
              />
              <span>Logout</span>
            </button>
          )}
        </div>

        {/* Profile Trigger Button */}
        <button
          type="button"
          onClick={() => setProfileMenuOpen((prev) => !prev)}
          className="w-full flex items-center gap-3 p-2.5 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left"
        >
          <img
            src={assets.user_icon}
            alt=""
            className="w-8 h-8 rounded-full shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium dark:text-primary truncate">
              {user ? user.name : "Login your account"}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              {user?.credits ?? 0} Credits
            </p>
          </div>
          <svg
            className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
              profileMenuOpen ? "rotate-180" : ""
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d='M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z'
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <img
        onClick={() => setIsMenuOpen(false)}
        src={assets.close_icon}
        className="absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert"
        alt=""
      />

      {/* Delete Confirmation Modal */}
      {chatToDelete &&
        createPortal(
          <div
            onClick={() => !deletingChat && setChatToDelete(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-xl bg-white dark:bg-[#1f1828] border border-gray-200 dark:border-[#80609F]/40 shadow-2xl p-6 space-y-4"
            >
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Delete Chat?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Are you sure you want to delete{" "}
                  <span className="font-medium text-gray-900 dark:text-white">
                    &ldquo;
                    {chatToDelete.messages?.length > 0
                      ? chatToDelete.messages[0].content.slice(0, 36)
                      : chatToDelete.name}
                    &rdquo;
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={deletingChat}
                  onClick={() => setChatToDelete(null)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-white/15 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deletingChat}
                  onClick={confirmDeleteChat}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-red-600 hover:bg-red-700 text-white disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {deletingChat ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Sidebar;
