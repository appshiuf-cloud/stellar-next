import Image from "next/image";
import { notFound } from "next/navigation";

import { CustomMDX } from "@/components/mdx/mdx";
import { getLegalPage } from "@/components/mdx/utils";
import PostDate from "@/components/post-date";
import Illustration from "@/public/images/page-illustration.svg";

export default function LegalPage({ slug }: { slug: string }) {
  const page = getLegalPage(slug);

  if (!page) {
    notFound();
  }

  const { metadata, content } = page;

  return (
    <section className="relative">
      {/* Radial gradient */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 flex aspect-square w-[800px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        aria-hidden="true"
      >
        <div className="absolute inset-0 translate-z-0 rounded-full bg-purple-500 opacity-30 blur-[120px]"></div>
        <div className="absolute h-64 w-64 translate-z-0 rounded-full bg-purple-400 opacity-70 blur-[80px]"></div>
      </div>

      {/* Illustration */}
      <div
        className="pointer-events-none absolute left-1/2 -z-10 -mt-16 -translate-x-1/2 opacity-90 blur-2xl md:block"
        aria-hidden="true"
      >
        <Image src={Illustration} className="max-w-none" width={1440} height={427} alt="Page Illustration" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl">
            {/* Page header */}
            <div className="pb-12 text-center md:pb-16">
              <h1 className="h1 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">
                {metadata.title}
              </h1>
              {metadata.publishedAt && (
                <p className="text-sm text-slate-500">
                  Last updated <PostDate dateString={metadata.publishedAt} />
                </p>
              )}
            </div>

            {/* Page content */}
            <div className="prose prose-headings:text-slate-50 prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed prose-a:text-purple-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-50 prose-strong:font-medium prose-ul:text-slate-400 prose-li:marker:text-slate-600 max-w-none text-slate-400">
              <CustomMDX source={content} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
