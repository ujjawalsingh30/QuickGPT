import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { dummyPlans, dummyPublishedImages } from "../assets/assets";

const features = [
  {
    title: "Intelligent AI Chat",
    description:
      "Get instant, accurate answers, code snippets with syntax highlighting, and markdown-formatted explanations powered by Gemini.",
    badge: "1 Credit / prompt",
  },
  {
    title: "AI Image Generation",
    description:
      "Turn your text prompts into crisp, high-resolution visuals in seconds and optionally publish them to the Community Gallery.",
    badge: "2 Credits / image",
  },
  {
    title: "Persistent Chat History",
    description:
      "Organize, search, and revisit all your past conversations anytime from your personal dashboard sidebar.",
    badge: "Cloud Synced",
  },
  {
    title: "Simple Credit System",
    description:
      "Start with 20 free credits upon sign-up and top up anytime with flexible, transparent credit packs via Stripe.",
    badge: "20 Free Credits",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wide uppercase rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary border border-purple-200 dark:border-[#80609F]/40">
              AI Chat &amp; Image Studio
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
              Create, Code &amp; Imagine{" "}
              <span className="bg-gradient-to-r from-[#A456F7] to-[#3D81F6] bg-clip-text text-transparent">
                Faster with QuickGPT
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Your unified workspace for conversational AI and instant image
              generation. Start chatting in seconds with 20 free credits on
              sign-up.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate("/login")}
                className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/20 cursor-pointer"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate("/about")}
                className="w-full sm:w-auto px-8 py-3.5 text-base font-medium rounded-lg border border-gray-300 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/70 dark:bg-white/[0.02] border-y border-gray-200/70 dark:border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Everything You Need in One Place</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Built for creators, developers, and everyday productivity.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="p-6 rounded-xl bg-white dark:bg-[#1b1622] border border-gray-200 dark:border-[#80609F]/30 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-md bg-purple-50 dark:bg-[#57317C]/40 text-purple-700 dark:text-primary mb-4">
                      {feature.badge}
                    </span>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Gallery */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <h2 className="text-3xl font-bold">Made with QuickGPT</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Explore AI-generated artwork shared by our community.
                </p>
              </div>
              <button
                onClick={() => navigate("/login")}
                className="text-sm font-medium text-purple-600 dark:text-primary hover:underline cursor-pointer self-start sm:self-auto"
              >
                Try Image Generation &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {dummyPublishedImages.slice(0, 6).map((item, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-xl overflow-hidden border border-gray-200 dark:border-[#80609F]/30 aspect-square"
                >
                  <img
                    src={item.imageUrl}
                    alt={`AI creation by ${item.userName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[11px] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity truncate">
                    By {item.userName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/70 dark:bg-white/[0.02] border-t border-gray-200/70 dark:border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Simple, Pay-As-You-Go Credits</h2>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Start free with 20 credits. Upgrade whenever you need more.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {dummyPlans.map((plan) => (
                <div
                  key={plan._id}
                  className={`rounded-xl p-6 border flex flex-col justify-between ${
                    plan._id === "pro"
                      ? "border-purple-500 bg-purple-50/70 dark:bg-purple-900/30 shadow-md"
                      : "border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1b1622]"
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                    <p className="text-3xl font-bold text-purple-600 dark:text-purple-300 mb-4">
                      ${plan.price}
                      <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                        {" "}
                        / {plan.credits} Credits
                      </span>
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-purple-600 dark:text-primary">
                            &#10003;
                          </span>
                          <span>{f}</span>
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
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto p-10 rounded-2xl bg-gradient-to-r from-[#A456F7]/15 to-[#3D81F6]/15 border border-purple-300/50 dark:border-[#80609F]/40">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to experience QuickGPT?
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Create your free account in seconds and access your AI dashboard.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="mt-6 px-8 py-3 text-base font-semibold text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Get Started Now
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
