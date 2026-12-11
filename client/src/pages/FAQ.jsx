import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const faqs = [
  {
    q: "How do I get started with QuickGPT?",
    a: "Click the Get Started button anywhere on the site to open the Login / Sign Up page. Creating an account takes seconds and includes 20 free credits.",
  },
  {
    q: "How many credits do text and image prompts cost?",
    a: "Text prompts cost 1 credit each, and AI image generation prompts cost 2 credits each.",
  },
  {
    q: "How do I purchase more credits?",
    a: "Once logged in, open the Credits page from the sidebar, choose Basic, Pro, or Premium, and complete payment securely through Stripe.",
  },
  {
    q: "What happens when I publish an image to the Community?",
    a: "If you check 'Publish Generated Image to Community' before generating an image, your image and display name will appear in the Community Images gallery for other users to view.",
  },
  {
    q: "Can I delete my chat history?",
    a: "Yes. Hover over any conversation in the sidebar and click the delete icon to remove it permanently.",
  },
  {
    q: "Does QuickGPT support dark mode?",
    a: "Yes, you can toggle between Light Mode and Dark Mode from both the top navigation bar and the dashboard sidebar.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary">
            FAQ
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Quick answers about accounts, credits, and features.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1b1622] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="text-purple-600 dark:text-primary text-lg shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4 space-y-3">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Still have questions? Contact us or jump right in.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="px-6 py-2.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer"
            >
              Contact Support
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
