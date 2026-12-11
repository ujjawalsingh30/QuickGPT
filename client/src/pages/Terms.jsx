import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Terms of Service</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            By accessing or using QuickGPT, you agree to be bound by these
            Terms of Service. If you do not agree, please discontinue use of
            the platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Accounts &amp; Credits</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            New accounts receive 20 complimentary credits. Text generations
            consume 1 credit per prompt and image generations consume 2 credits
            per prompt. Purchased credit packs are non-refundable once
            credited to your account, except where required by law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Acceptable Use</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            You agree not to use QuickGPT to generate harmful, illegal,
            abusive, or infringing content, or to attempt to bypass credit
            limits or platform security controls.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. AI-Generated Content</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            AI outputs may occasionally be inaccurate or incomplete. You are
            responsible for reviewing generated text, code, and images before
            relying on them in production or public contexts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Changes to Terms</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            We may update these terms from time to time. Continued use of
            QuickGPT after updates constitutes acceptance of the revised terms.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
