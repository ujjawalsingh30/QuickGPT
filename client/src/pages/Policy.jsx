import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Policy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Information We Collect</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            When you create a QuickGPT account, we collect your name, email
            address, and securely hashed password. We also store the chats,
            prompts, and AI-generated responses or images you create within your
            workspace so you can access your history across sessions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            2. How We Use Your Information
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Your information is used to authenticate your account, deliver AI
            text and image generation results, track credit balances, and
            process credit purchases. If you choose to publish a generated image
            to the Community Gallery, that image and your display name will be
            visible to other users.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Third-Party Services</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            QuickGPT relies on trusted third-party providers to operate:
            Groq / AI models for text generation, ImageKit for AI image
            generation and media hosting, and Stripe for secure payment
            processing. We do not store your credit card details on our
            servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            4. Local Storage &amp; Authentication
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            We use browser local storage to keep your authentication token and
            selected theme (light or dark mode) so you remain signed in and
            keep your display preferences.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Data Deletion &amp; Contact</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            You can delete individual chats anytime from your sidebar. For
            account deletion or privacy inquiries, please reach out via our
            Contact page or email support@quickgpt.app.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Policy;
