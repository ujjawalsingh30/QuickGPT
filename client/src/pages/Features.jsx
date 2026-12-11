import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const featureSections = [
  {
    tag: "Conversational AI",
    title: "Smart Text & Code Assistant",
    description:
      "Powered by Gemini, QuickGPT answers questions, drafts content, and writes clean code with full Markdown formatting and Prism syntax highlighting.",
    points: [
      "1 credit per text prompt",
      "Formatted headings, lists, and code blocks",
      "Instant responses inside your chat workspace",
    ],
  },
  {
    tag: "Visual Studio",
    title: "AI Image Generation",
    description:
      "Switch your chat box to Image mode, describe any scene, and generate high-resolution 800×800 visuals hosted via ImageKit.",
    points: [
      "2 credits per generated image",
      "Optional one-click publish to Community Gallery",
      "Download or open full-size images anytime",
    ],
  },
  {
    tag: "Workspace",
    title: "Organized Chat History & Search",
    description:
      "Every conversation is saved to your account so you can search past prompts, switch between threads, or delete old chats with a click.",
    points: [
      "Real-time sidebar conversation search",
      "Create unlimited chat threads",
      "Dark and light mode synced to your browser",
    ],
  },
  {
    tag: "Billing",
    title: "Transparent Credit Packs",
    description:
      "No recurring lock-in. Start with 20 free credits and purchase additional packs whenever you need them via Stripe Checkout.",
    points: [
      "20 free credits on sign-up",
      "Basic, Pro, and Premium credit bundles",
      "Credits are added automatically after checkout",
    ],
  },
];

const Features = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="text-center space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary">
            Features
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold">
            Powerful Tools in One Simple Interface
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore everything included in your QuickGPT dashboard—from fast AI
            conversations to image generation and community sharing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureSections.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-2xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622] flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-md bg-purple-100 dark:bg-[#57317C]/40 text-purple-700 dark:text-primary">
                  {item.tag}
                </span>
                <h2 className="text-2xl font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300 pt-2 border-t border-gray-200/70 dark:border-white/10">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <span className="text-purple-600 dark:text-primary">
                      &#10003;
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3.5 text-base font-semibold text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Get Started Free
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Features;
