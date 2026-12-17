import Image from "next/image";

import Illustration from "@/public/images/glow-bottom.svg";

import Particles from "./particles";

export default function Hero() {
  return (
    <section>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Particles animation */}
        <Particles className="absolute inset-0 -z-10" />

        {/* Illustration */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 -mx-28 overflow-hidden rounded-b-[3rem]"
          aria-hidden="true"
        >
          <div className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2">
            <Image src={Illustration} className="max-w-none" width={2146} priority alt="Hero Illustration" />
          </div>
        </div>

        <div className="pt-32 pb-16 md:pt-52 md:pb-32">
          {/* Hero content */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6" data-aos="fade-down">
              <div className="relative inline-flex before:absolute before:inset-0 before:bg-purple-500 before:blur-md">
                <a
                  className="btn-sm group relative py-0.5 text-slate-300 shadow-sm transition duration-150 ease-in-out [background:linear-gradient(var(--color-purple-500),var(--color-purple-500))_padding-box,linear-gradient(var(--color-purple-500),var(--color-purple-200)_75%,transparent_100%)_border-box] before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-slate-800/50 hover:text-white"
                  href="#0"
                >
                  <span className="relative inline-flex items-center">
                    API Studio is now in beta{" "}
                    <span className="ml-1 tracking-normal text-purple-500 transition-transform duration-150 ease-in-out group-hover:translate-x-0.5">
                      -&gt;
                    </span>
                  </span>
                </a>
              </div>
            </div>
            <h1
              className="h1 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent"
              data-aos="fade-down"
            >
              The API Security Framework
            </h1>
            <p className="mb-8 text-lg text-slate-300" data-aos="fade-down" data-aos-delay="200">
              Our landing page template works on all devices, so you only have to set it up once, and get beautiful
              results forever.
            </p>
            <div
              className="mx-auto max-w-xs space-y-4 sm:inline-flex sm:max-w-none sm:justify-center sm:space-y-0 sm:space-x-4"
              data-aos="fade-down"
              data-aos-delay="400"
            >
              <div>
                <a
                  className="btn group w-full bg-linear-to-r from-white/80 via-white to-white/80 text-slate-900 transition duration-150 ease-in-out hover:bg-white"
                  href="#0"
                >
                  Get Started{" "}
                  <span className="ml-1 tracking-normal text-purple-500 transition-transform duration-150 ease-in-out group-hover:translate-x-0.5">
                    -&gt;
                  </span>
                </a>
              </div>
              <div>
                <a
                  className="btn w-full bg-slate-900/25 text-slate-200 transition duration-150 ease-in-out hover:bg-slate-900/30 hover:text-white"
                  href="#0"
                >
                  <svg
                    className="mr-3 shrink-0 fill-slate-300"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                  >
                    <path d="m1.999 0 1 2-1 2 2-1 2 1-1-2 1-2-2 1zM11.999 0l1 2-1 2 2-1 2 1-1-2 1-2-2 1zM11.999 10l1 2-1 2 2-1 2 1-1-2 1-2-2 1zM6.292 7.586l2.646-2.647L11.06 7.06 8.413 9.707zM0 13.878l5.586-5.586 2.122 2.121L2.12 16z" />
                  </svg>
                  <span>Read the docs</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
