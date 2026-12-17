export const metadata = {
  title: "Contact - Stellar",
  description: "Get in touch with the Stellar team — we'd love to hear from you.",
};

import Image from "next/image";

import Cta from "@/components/cta-02";
import Particles from "@/components/particles";
import Illustration from "@/public/images/page-illustration.svg";

import ContactForm from "./contact-form";

const contactMethods = [
  {
    title: "Talk to sales",
    description: "Interested in Stellar for your team? Tell us about your needs and we'll find the right plan.",
    linkLabel: "sales@stellar.com",
    href: "mailto:sales@stellar.com",
    icon: (
      <svg className="h-5 w-5 fill-purple-500" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.5 2h-13A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2Zm-.3 2L8 8.3 1.8 4h12.4ZM2 12V5.3l5.4 3.8c.2.1.4.2.6.2s.4-.1.6-.2L14 5.3V12H2Z" />
      </svg>
    ),
  },
  {
    title: "Product support",
    description: "Already using Stellar and need a hand? Our support team is here to help you out.",
    linkLabel: "support@stellar.com",
    href: "mailto:support@stellar.com",
    icon: (
      <svg className="h-5 w-5 fill-purple-500" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm0 14A6 6 0 1 1 8 2a6 6 0 0 1 0 12Zm1-4H7V5h2v5Zm0 3H7v-2h2v2Z" />
      </svg>
    ),
  },
  {
    title: "Visit us",
    description: "Prefer to say hello in person? Our team is based in the heart of San Francisco.",
    linkLabel: "500 Mission St, San Francisco",
    href: "#0",
    icon: (
      <svg className="h-5 w-5 fill-purple-500" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 0C4.7 0 2 2.7 2 6c0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6Zm0 8.5A2.5 2.5 0 1 1 8 3.5a2.5 2.5 0 0 1 0 5Z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <>
      <section className="relative">
        {/* Radial gradient */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -z-10 flex aspect-square w-[800px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          aria-hidden="true"
        >
          <div className="absolute inset-0 translate-z-0 rounded-full bg-purple-500 opacity-30 blur-[120px]"></div>
          <div className="absolute h-64 w-64 translate-z-0 rounded-full bg-purple-400 opacity-70 blur-[80px]"></div>
        </div>

        {/* Particles animation */}
        <Particles className="absolute inset-0 -z-10 h-96" quantity={15} />

        {/* Illustration */}
        <div
          className="pointer-events-none absolute left-1/2 -z-10 -mt-16 -translate-x-1/2 opacity-90 blur-2xl md:block"
          aria-hidden="true"
        >
          <Image src={Illustration} className="max-w-none" width={1440} height={427} alt="Page Illustration" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pt-32 md:pt-40">
            {/* Section header */}
            <div className="pb-12 text-center md:pb-20">
              <div className="inline-flex bg-linear-to-r from-purple-500 to-purple-200 bg-clip-text pb-3 font-medium text-transparent">
                We&apos;d love to hear from you
              </div>
              <h1 className="h1 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">
                Get in touch
              </h1>
              <div className="mx-auto max-w-3xl">
                <p className="text-lg text-slate-400">
                  Questions, feedback, or just want to talk through your setup? Drop us a line and a real human will get
                  back to you.
                </p>
              </div>
            </div>

            {/* Contact content */}
            <div className="pb-12 md:pb-20">
              <div className="grid gap-8 md:grid-cols-5 md:gap-12">
                {/* Contact methods */}
                <div className="md:col-span-2">
                  <div className="space-y-4">
                    {contactMethods.map((method, index) => (
                      <div
                        key={index}
                        className="rounded-3xl border border-slate-800 bg-linear-to-tr from-slate-800 to-slate-800/25"
                      >
                        <div className="p-5">
                          <div className="mb-3 flex items-center space-x-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-500/10">
                              {method.icon}
                            </div>
                            <h3 className="font-semibold text-slate-100">{method.title}</h3>
                          </div>
                          <p className="mb-3 text-sm text-slate-400">{method.description}</p>
                          <a
                            className="inline-flex items-center text-sm font-medium text-purple-500 transition duration-150 ease-in-out hover:text-purple-400"
                            href={method.href}
                          >
                            {method.linkLabel}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact form */}
                <div className="md:col-span-3">
                  <div className="rounded-3xl border border-slate-800 bg-linear-to-tr from-slate-800 to-slate-800/25">
                    <div className="p-6 md:p-8">
                      <ContactForm />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
