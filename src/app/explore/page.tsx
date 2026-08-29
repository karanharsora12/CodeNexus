import { getCommunitiesByCategory } from "@/lib/actions/communities";
import { CommunityCard } from "@/components/communities/community-card";
import Link from "next/link";
import { ArrowRight, Compass, TrendingUp, Users } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore",
};

export default async function ExplorePage() {
  const result = await getCommunitiesByCategory();

  if (!result.success || !result.data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <Compass className="h-12 w-12 text-muted-foreground/30" />
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">
          Failed to load communities. Please try again.
        </p>
      </div>
    );
  }

  const categories = result.data;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Explore Communities
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Discover developer communities that match your interests.
        </p>
      </section>

      {/* Category Pills */}
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
        <a href="#" className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          All
        </a>
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
            className="shrink-0 cursor-pointer rounded-full bg-muted/60 px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {cat.name}
          </a>
        ))}
      </div>

      {/* Categories Grid */}
      <div className="flex flex-col gap-8 pb-10">
        {categories.map((category) => (
          <section key={category.id} id={category.name.toLowerCase().replace(/\s+/g, '-')}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-foreground">
                {category.name}
              </h2>
              {category.communities.length > 6 && (
                <button className="text-xs font-semibold text-primary hover:underline">
                  Show all
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.communities.slice(0, 6).map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
