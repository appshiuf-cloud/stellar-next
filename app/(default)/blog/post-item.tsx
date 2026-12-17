import Image from "next/image";
import Link from "next/link";

import type { MDXDoc } from "@/components/mdx/utils";
import PostDate from "@/components/post-date";

export default function PostItem({ post }: { post: MDXDoc }) {
  const { metadata, slug } = post;
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-800 bg-linear-to-tr from-slate-800 to-slate-800/25 transition-colors hover:border-slate-700/60">
      {metadata.image && (
        <Link
          href={`/blog/${slug}`}
          className="relative block overflow-hidden rounded-t-[inherit]"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            src={metadata.image}
            width={574}
            height={326}
            alt={metadata.title}
          />
        </Link>
      )}
      <div className="flex grow flex-col p-5">
        <div className="grow">
          {metadata.publishedAt && (
            <div className="mb-2 text-xs font-medium tracking-wider text-purple-500 uppercase">
              <PostDate dateString={metadata.publishedAt} />
            </div>
          )}
          <h3 className="mb-2 text-lg font-bold text-slate-100">
            <Link href={`/blog/${slug}`} className="transition-colors hover:text-white">
              {metadata.title}
            </Link>
          </h3>
          {metadata.summary && <p className="line-clamp-3 text-sm text-slate-400">{metadata.summary}</p>}
        </div>
        {metadata.author && (
          <div className="mt-4 flex items-center border-t pt-4 [border-image:linear-gradient(to_right,--theme(--color-slate-700/.3),--theme(--color-slate-700),--theme(--color-slate-700/.3))1]">
            {metadata.authorImg && (
              <Image
                className="mr-3 rounded-full"
                src={metadata.authorImg}
                width={28}
                height={28}
                alt={metadata.author}
              />
            )}
            <div className="text-sm">
              <span className="font-medium text-slate-300">{metadata.author}</span>
              {metadata.authorRole && <span className="text-slate-500"> · {metadata.authorRole}</span>}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
