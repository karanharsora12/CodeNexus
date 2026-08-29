import { PostFeed } from "@/components/posts/post-feed"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Popular Posts",
};

export default async function PopularPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedParams = await searchParams;
  const sort = typeof resolvedParams.sort === "string" ? resolvedParams.sort : "best";

  return (
    <PostFeed 
      feed="popular" 
      sort={sort} 
      title="Popular Discussions"
      description="The most active and highly rated conversations happening right now."
    />
  )
}
