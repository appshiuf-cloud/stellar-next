import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CustomMDX } from "@/components/mdx/mdx";
import { getBlogPost, getBlogPosts } from "@/components/mdx/utils";
import Particles from "@/components/particles";
import PostDate from "@/components/post-date";
import Illustration from "@/public/images/page-illustration.svg";

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.metadata.title} - Stellar`,
    description: post.metadata.summary,
  };
}

export default async function BlogSingle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const { metadata, content } = post;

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
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl">
            {/* Back */}
            <div className="mb-4">
              <Link className="group inline-flex text-sm font-medium text-purple-500" href="/blog">
                <span className="mr-1 tracking-normal transition-transform duration-150 ease-in-out group-hover:-translate-x-0.5">
                  &lt;-
                </span>{" "}
                Back to blog
              </Link>
            </div>

            {/* Header */}
            <article>
              <header className="mb-8">
                <h1 className="h2 bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-4 text-transparent">
                  {metadata.title}
                </h1>
                <div className="flex items-center space-x-4">
                  {metadata.authorImg && (
                    <Image
                      className="rounded-full"
                      src={metadata.authorImg}
                      width={32}
                      height={32}
                      alt={metadata.author ?? "Author"}
                    />
                  )}
                  <div className="text-sm">
                    {metadata.author && <span className="font-medium text-slate-300">{metadata.author}</span>}
                    {metadata.publishedAt && (
                      <span className="text-slate-500">
                        {" "}
                        · <PostDate dateString={metadata.publishedAt} />
                      </span>
                    )}
                  </div>
                </div>
              </header>

              {metadata.image && (
                <figure className="mb-8 rounded-3xl bg-linear-to-b from-slate-300/20 to-transparent p-px">
                  <Image
                    className="aspect-video w-full rounded-[inherit] object-cover"
                    src={metadata.image}
                    width={768}
                    height={432}
                    alt={metadata.title}
                    priority
                  />
                </figure>
              )}

              {/* Content */}
              <div className="prose prose-headings:text-slate-50 prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed prose-a:text-purple-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-50 prose-strong:font-medium prose-blockquote:pl-5 prose-blockquote:xl:-ml-5 prose-blockquote:border-l-2 prose-blockquote:border-purple-500 prose-blockquote:font-medium prose-blockquote:text-slate-300 prose-blockquote:italic prose-ul:text-slate-400 prose-li:marker:text-slate-600 max-w-none text-slate-400">
                <CustomMDX source={content} />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
