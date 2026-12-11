import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { dummyPlans } from "../assets/assets";

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="text-center space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary">
            Pricing
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold">
            Flexible Credit Plans
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Every new account starts with 20 free credits. Top up anytime with
            one-time credit packs—no hidden subscriptions.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dummyPlans.map((plan) => (
            <div
              key={plan._id}
              className={`rounded-2xl p-7 border flex flex-col justify-between ${
                plan._id === "pro"
                  ? "border-purple-500 bg-purple-50/70 dark:bg-purple-900/30 shadow-lg"
                  : "border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1b1622]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold">{plan.name}</h2>
                  {plan._id === "pro" && (
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-purple-600 text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-300 mb-5">
                  ${plan.price}
                  <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                    {" "}
                    / {plan.credits} Credits
                  </span>
                </p>
                <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-purple-600 dark:text-primary">
                        &#10003;
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => navigate("/login")}
                className="w-full py-2.5 rounded-lg font-medium text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Credit Usage Breakdown */}
        <div className="p-8 rounded-2xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
          <h3 className="text-lg font-semibold mb-4">How Credits Work</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-600 dark:text-gray-300">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                20 Free Starter Credits
              </p>
              <p>Automatically added when you create your account.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                1 Credit per Text Prompt
              </p>
              <p>Chat, debug code, summarize, or brainstorm in Text mode.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                2 Credits per Image
              </p>
              <p>Generate custom 800×800 AI images in Image mode.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
