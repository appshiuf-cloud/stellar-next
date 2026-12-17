"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/10">
          <svg className="h-6 w-6 fill-purple-500" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.4 3.686 5.707 12.379 1.6 8.272 3.014 6.858l2.693 2.693 7.279-7.279z" />
          </svg>
        </div>
        <h3 className="mb-1 text-lg font-semibold text-slate-100">Message sent</h3>
        <p className="text-sm text-slate-400">Thanks for reaching out — we&apos;ll get back to you shortly.</p>
        <button
          className="mt-6 text-sm font-medium text-purple-500 transition duration-150 ease-in-out hover:text-purple-400"
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium text-slate-300" htmlFor="first-name">
              First name <span className="text-rose-500">*</span>
            </label>
            <input id="first-name" className="form-input w-full" type="text" placeholder="E.g., Mark" required />
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium text-slate-300" htmlFor="last-name">
              Last name <span className="text-rose-500">*</span>
            </label>
            <input id="last-name" className="form-input w-full" type="text" placeholder="E.g., Rossi" required />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300" htmlFor="email">
            Email <span className="text-rose-500">*</span>
          </label>
          <input id="email" className="form-input w-full" type="email" placeholder="markrossi@company.com" required />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300" htmlFor="topic">
            How can we help? <span className="text-rose-500">*</span>
          </label>
          <select id="topic" className="form-select w-full py-2 text-sm" required defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            <option>Sales enquiry</option>
            <option>Product support</option>
            <option>Partnerships</option>
            <option>Press &amp; media</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300" htmlFor="message">
            Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="message"
            className="form-textarea w-full"
            rows={4}
            placeholder="Tell us a little about what you need…"
            required
          />
        </div>
      </div>
      <div className="mt-6">
        <button
          type="submit"
          className="btn group w-full bg-purple-500 text-sm text-white shadow-xs hover:bg-purple-600"
        >
          Send message{" "}
          <span className="ml-1 tracking-normal text-purple-300 transition-transform duration-150 ease-in-out group-hover:translate-x-0.5">
            -&gt;
          </span>
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">
        We&apos;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}
