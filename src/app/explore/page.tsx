import { PostFeed } from "@/components/posts/post-feed"

export default async function ExplorePage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedParams = await searchParams;
  const sort = typeof resolvedParams.sort === "string" ? resolvedParams.sort : "best";

  return (
    <PostFeed 
      feed="explore" 
      sort={sort} 
      title="Explore"
      description="Discover new communities, tags, and topics you might have missed."
    />
  )
}
