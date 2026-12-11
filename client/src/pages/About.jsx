import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Intro */}
        <section className="text-center space-y-4">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary">
            About QuickGPT
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold">
            Built to Make AI Effortless &amp; Accessible
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            QuickGPT brings conversational intelligence and creative image
            generation together in one fast, distraction-free workspace.
          </p>
        </section>

        {/* Mission & Tech */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
            <h2 className="text-xl font-semibold mb-3">Our Mission</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              We believe powerful AI tools shouldn&apos;t require juggling
              multiple subscriptions or complicated interfaces. QuickGPT gives
              everyone a single dashboard to brainstorm, write code, and
              generate custom artwork using a simple, transparent credit model.
            </p>
          </div>
          <div className="p-8 rounded-2xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
            <h2 className="text-xl font-semibold mb-3">How It Works</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Under the hood, QuickGPT pairs Google&apos;s Gemini models for
              fast, context-rich text and code responses with ImageKit&apos;s
              AI generation pipeline for crisp visuals—all backed by secure
              Stripe checkout and cloud-synced chat history.
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30">
            <p className="text-3xl font-bold text-purple-600 dark:text-primary">
              20 Free
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Starter credits for every new account
            </p>
          </div>
          <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30">
            <p className="text-3xl font-bold text-purple-600 dark:text-primary">
              Text &amp; Image
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Dual-mode AI right inside one chat box
            </p>
          </div>
          <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30">
            <p className="text-3xl font-bold text-purple-600 dark:text-primary">
              Community
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Share and explore published AI artwork
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center pt-4">
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3 text-base font-semibold text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Get Started with QuickGPT
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
