import React, { useState } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message received! We will get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gradient-to-b dark:from-[#1f1b24] dark:to-[#000000] text-gray-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700 dark:bg-[#57317C]/40 dark:text-primary mb-3">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Get in Touch</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Have a question about credits, billing, or features? Send us a
            message and our team will respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
              <h3 className="font-semibold mb-1">Email Support</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                support@quickgpt.app
              </p>
            </div>
            <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
              <h3 className="font-semibold mb-1">Response Time</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Usually within 24 hours on business days.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-gray-50/60 dark:bg-[#1b1622]">
              <h3 className="font-semibold mb-1">Billing &amp; Credits</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                All payments are securely processed via Stripe.
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-2 p-8 rounded-2xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1b1622] space-y-5 shadow-sm"
          >
            {submitted && (
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-sm text-green-700 dark:text-green-300">
                Thank you for reaching out! Your message has been submitted.
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1.5">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">
                Message
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you?"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-white/15 bg-transparent text-sm outline-none focus:border-purple-600 resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
