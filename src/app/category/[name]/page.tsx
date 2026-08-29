import { db } from "@/lib/db";
import { categories } from "@/lib/db/schema";
import { ilike } from "drizzle-orm";
import { PostFeed } from "@/components/posts/post-feed";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export async function generateMetadata(
  { params }: { params: Promise<{ name: string }> }
): Promise<Metadata> {
  const { name } = await params;
  return {
    title: `Category: ${name.charAt(0).toUpperCase() + name.slice(1)}`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const sort =
    typeof resolvedSearchParams.sort === "string"
      ? resolvedSearchParams.sort
      : "best";
  const decodedName = decodeURIComponent(resolvedParams.name);

  // Find exact casing from the db to ensure arrayContains matches correctly
  const dbCategories = await db
    .select()
    .from(categories)
    .where(ilike(categories.name, decodedName))
    .limit(1);

  if (dbCategories.length === 0) {
    notFound();
  }

  const categoryName = dbCategories[0].name;

  return (
    <PostFeed
      feed="explore"
      sort={sort}
      title={`${categoryName}`}
      description={`Discover the latest discussions, projects, and ideas about ${categoryName}.`}
      category={categoryName}
    />
  );
}
