import Image from "next/image";
import Link from "next/link";

import Highlighter, { HighlighterItem02 } from "@/components/highlighter";
import { getCustomers } from "@/components/mdx/utils";
import Particles from "@/components/particles";

export default function RelatedPosts({ currentSlug }: { currentSlug: string }) {
  const items = getCustomers()
    .filter((customer) => customer.slug !== currentSlug)
    .slice(0, 3);

  if (items.length === 0) return null;

  return (
    <aside>
      <h2 className="inline-flex bg-linear-to-r from-slate-200/60 via-slate-200 to-slate-200/60 bg-clip-text pb-8 text-lg font-bold text-transparent">
        Related stories
      </h2>
      <div className="mx-auto sm:max-w-[728px] lg:max-w-none">
        <Highlighter className="group grid gap-4 sm:grid-cols-3 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <div key={item.slug}>
              <Link href={`/customers/${item.slug}`}>
                <HighlighterItem02>
                  <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-slate-900">
                    {/* Particles animation */}
                    <Particles className="absolute inset-0 -z-10" quantity={3} />
                    <div className="relative flex h-32 items-center justify-center lg:h-36">
                      <Image
                        className="h-full w-full object-cover"
                        src={item.metadata.bg}
                        width={352}
                        height={198}
                        alt=""
                        aria-hidden="true"
                      />
                      <div className="absolute flex h-10 w-28 items-center justify-center">
                        <Image
                          className="object-contain"
                          src={item.metadata.logo}
                          fill
                          unoptimized
                          alt={item.metadata.company}
                        />
                      </div>
                    </div>
                  </div>
                </HighlighterItem02>
              </Link>
            </div>
          ))}
        </Highlighter>
      </div>
    </aside>
  );
}
