export const metadata = {
  title: "Changelog - Stellar",
  description: "New updates and improvements to Stellar.",
};

import Image from "next/image";

import Cta from "@/components/cta-03";
import { getUpdatePosts } from "@/components/mdx/utils";
import Particles from "@/components/particles";
import Illustration from "@/public/images/page-illustration.svg";

import PostItem from "./post-item";

export default function Changelog() {
  const allUpdates = getUpdatePosts();

  // Sort posts by date
  allUpdates.sort((a, b) => {
    return new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1;
  });

  return (
    <>
      {/* Content */}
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
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
            {/* Page header */}
            <div className="pb-12 text-center md:pb-20">
              <h1 className="h1 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">
                What's New
              </h1>
              <div className="mx-auto max-w-3xl">
                <p className="text-lg text-slate-400">New updates and improvements to Stellar.</p>
              </div>
            </div>

            {/* Content */}
            <div className="mx-auto max-w-3xl">
              <div className="relative">
                <div
                  className="after:animate-shine absolute top-4 left-[2px] -z-10 h-full w-0.5 overflow-hidden bg-slate-800 [mask-image:linear-gradient(0deg,transparent,var(--color-white)_150px,var(--color-white))] after:absolute after:top-0 after:left-0 after:h-4 after:w-0.5 after:-translate-y-full after:bg-[linear-gradient(180deg,transparent,--theme(--color-purple-500/.65)_25%,--theme(--color-purple-200)_50%,--theme(--color-purple-500/.65)_75%,transparent)]"
                  aria-hidden="true"
                ></div>
                {allUpdates.map((post, postIndex) => (
                  <PostItem key={postIndex} {...post} />
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="mx-auto max-w-3xl">
              <ul className="mt-12 flex items-center justify-between pl-8 md:pl-48">
                <li>
                  <span className="btn-sm group relative cursor-not-allowed text-slate-700 transition duration-150 ease-in-out [background:linear-gradient(var(--color-slate-900),var(--color-slate-900))_padding-box,conic-gradient(var(--color-slate-400),var(--color-slate-700)_25%,var(--color-slate-700)_75%,var(--color-slate-400)_100%)_border-box] before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-slate-800/30">
                    <span className="relative inline-flex items-center">
                      <span className="mr-1 tracking-normal text-slate-700">&lt;-</span> Previous Page
                    </span>
                  </span>
                </li>
                <li>
                  <a
                    className="btn-sm group relative text-slate-300 transition duration-150 ease-in-out [background:linear-gradient(var(--color-slate-900),var(--color-slate-900))_padding-box,conic-gradient(var(--color-slate-400),var(--color-slate-700)_25%,var(--color-slate-700)_75%,var(--color-slate-400)_100%)_border-box] before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-slate-800/30 hover:text-white"
                    href="#0"
                  >
                    <span className="relative inline-flex items-center">
                      Next Page{" "}
                      <span className="ml-1 tracking-normal text-purple-500 transition-transform duration-150 ease-in-out group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
