import { PostFeed } from "@/components/posts/post-feed"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export default async function Home({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedParams = await searchParams;
  const sort = typeof resolvedParams.sort === "string" ? resolvedParams.sort : "best";

  return (
    <PostFeed 
      feed="home" 
      sort={sort} 
      title="Good evening, developers."
      description="Discover discussions, projects and ideas from the developer community."
    />
  )
}
