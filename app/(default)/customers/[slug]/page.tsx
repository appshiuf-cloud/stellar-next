import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CustomMDX } from "@/components/mdx/mdx";
import { getCustomer, getCustomers } from "@/components/mdx/utils";
import Particles from "@/components/particles";
import Illustration from "@/public/images/page-illustration.svg";

import RelatedPosts from "./related-posts";

export async function generateStaticParams() {
  return getCustomers().map((customer) => ({ slug: customer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const customer = getCustomer(slug);
  if (!customer) return {};
  return {
    title: `${customer.metadata.title} - Stellar`,
    description: customer.metadata.summary,
  };
}

export default async function CustomerSingle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const customer = getCustomer(slug);

  if (!customer) {
    notFound();
  }

  const { metadata, content } = customer;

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
        <div className="border-b pt-32 [border-image:linear-gradient(to_right,transparent,var(--color-slate-800),transparent)1] md:pt-40">
          <div className="md:flex md:justify-between">
            {/* Page content */}
            <div className="pb-12 md:grow md:pb-20">
              <div className="max-w-3xl">
                <article className="mb-12 border-b pb-12 [border-image:linear-gradient(to_right,transparent,var(--color-slate-800),transparent)1]">
                  <div className="mb-4">
                    <Link className="group inline-flex text-sm font-medium text-purple-500" href="/customers">
                      <span className="mr-1 tracking-normal transition-transform duration-150 ease-in-out group-hover:-translate-x-0.5">
                        &lt;-
                      </span>{" "}
                      Go Back
                    </Link>
                  </div>

                  <header>
                    <h1 className="h2 inline-flex bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">
                      {metadata.title}
                    </h1>
                    {metadata.author && (
                      <div className="mb-8 flex items-center space-x-4 text-sm">
                        {metadata.authorImg && (
                          <Image
                            className="rounded-full"
                            src={metadata.authorImg}
                            width={32}
                            height={32}
                            alt={metadata.author}
                          />
                        )}
                        <div>
                          <div className="font-medium text-slate-300">{metadata.author}</div>
                          {metadata.authorRole && <div className="text-slate-500">{metadata.authorRole}</div>}
                        </div>
                      </div>
                    )}
                  </header>

                  {/* Post content */}
                  <div className="prose prose-headings:text-slate-50 prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed prose-a:text-purple-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-50 prose-strong:font-medium prose-blockquote:pl-5 prose-blockquote:xl:-ml-5 prose-blockquote:border-l-2 prose-blockquote:border-purple-500 prose-blockquote:font-medium prose-blockquote:text-slate-300 prose-blockquote:italic prose-ul:text-slate-400 max-w-none text-slate-400">
                    <CustomMDX source={content} />
                  </div>
                </article>

                <RelatedPosts currentSlug={slug} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="pb-12 md:w-64 md:shrink-0 md:pt-[3.75rem] md:pb-20 lg:w-80 lg:pt-0">
              <div className="sticky top-6 md:pl-6 lg:pl-10">
                {/* Sidebar content */}
                <div className="space-y-6">
                  {/* Widget */}
                  <div className="rounded-3xl border border-slate-800 bg-linear-to-tr from-slate-800 to-slate-800/25">
                    <div className="px-5 py-6">
                      <div className="mb-5">
                        <div className="text-lg font-semibold text-slate-100">{metadata.company}</div>
                      </div>
                      <ul className="text-sm">
                        {metadata.location && (
                          <li className="flex items-center justify-between space-x-2 border-t py-3 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
                            <span className="text-slate-400">Location</span>
                            <span className="font-medium text-slate-300">{metadata.location}</span>
                          </li>
                        )}
                        {metadata.website && (
                          <li className="flex items-center justify-between space-x-2 border-t py-3 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
                            <span className="text-slate-400">Website</span>
                            <a className="flex items-center space-x-1 font-medium text-purple-500" href="#0">
                              <span>{metadata.website}</span>
                              <svg className="fill-current" xmlns="http://www.w3.org/2000/svg" width="9" height="9">
                                <path d="m1.285 8.514-.909-.915 5.513-5.523H1.663l.01-1.258h6.389v6.394H6.794l.01-4.226z" />
                              </svg>
                            </a>
                          </li>
                        )}
                        {metadata.industry && (
                          <li className="flex items-center justify-between space-x-2 border-t py-3 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
                            <span className="text-slate-400">Industry</span>
                            <span className="font-medium text-slate-300">{metadata.industry}</span>
                          </li>
                        )}
                        {metadata.product && (
                          <li className="flex items-center justify-between space-x-2 border-t py-3 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
                            <span className="text-slate-400">Product</span>
                            <span className="font-medium text-slate-300">{metadata.product}</span>
                          </li>
                        )}
                        {metadata.impact && (
                          <li className="flex items-center justify-between space-x-2 border-t py-3 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
                            <span className="text-slate-400">Impact</span>
                            <span className="font-medium text-slate-300">{metadata.impact}</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
