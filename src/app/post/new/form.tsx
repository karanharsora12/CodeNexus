"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  PenSquare,
  ChevronDown,
  X,
  ArrowLeft,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { createPost } from "@/lib/actions/posts";

interface CommunityOption {
  id: string;
  name: string;
  icon: string | null;
}

function communityHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

export function NewPostForm({
  communities: communitiesList,
}: {
  communities: CommunityOption[];
}) {
  const router = useRouter();
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [tags, setTags] = React.useState<string[]>([]);
  const [tagInput, setTagInput] = React.useState("");
  const [selectedCommunity, setSelectedCommunity] =
    React.useState<CommunityOption | null>(null);
  const [communitySearch, setCommunitySearch] = React.useState("");
  const [showCommunityDropdown, setShowCommunityDropdown] =
    React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const filteredCommunities = communitiesList.filter(
    (c) =>
      c.name.toLowerCase().includes(communitySearch.toLowerCase()) &&
      c.id !== selectedCommunity?.id,
  );

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase();
      if (tag && !tags.includes(tag) && tags.length < 5) {
        setTags([...tags, tag]);
        setTagInput("");
      }
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }
    if (!selectedCommunity) {
      setError("Please select a community.");
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      setError("Please write some content.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const result = await createPost({
      title: title.trim(),
      communityId: selectedCommunity.id,
      excerpt: content,
      tags,
    });

    if (result.error) {
      setError(result.error);
      setIsSubmitting(false);
    } else {
      router.push(`/post/${result.postId}`);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex items-center gap-3 pb-1">
        <button
          onClick={() => router.back()}
          className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Create Post
          </h1>
          <p className="text-sm text-muted-foreground">
            Share your knowledge with the community
          </p>
        </div>
      </section>

      {/* Form Card */}
      <section className="rounded-2xl border border-border/60 bg-card">
        {/* Community Selector */}
        <div className="border-b border-border/40 px-5 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Post to
          </p>
          <div className="relative">
            <button
              onClick={() => setShowCommunityDropdown(!showCommunityDropdown)}
              className="flex w-full items-center gap-3 rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm transition-colors hover:border-border"
            >
              {selectedCommunity ? (
                <>
                  <Avatar className="size-7">
                    <AvatarImage src={selectedCommunity.icon || undefined} />
                    <AvatarFallback
                      className="text-[9px] font-bold text-white"
                      style={{
                        backgroundColor: `hsl(${communityHue(selectedCommunity.name)} 72% 50%)`,
                      }}
                    >
                      {selectedCommunity.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-foreground">
                    r/{selectedCommunity.name}
                  </span>
                </>
              ) : (
                <span className="text-muted-foreground">
                  Choose a community
                </span>
              )}
              <ChevronDown className="ml-auto size-4 text-muted-foreground" />
            </button>

            {showCommunityDropdown && (
              <div className="absolute inset-x-0 top-full z-50 mt-1 overflow-hidden rounded-xl border border-border/60 bg-card shadow-lg">
                <div className="border-b border-border/40 p-2">
                  <input
                    type="text"
                    placeholder="Search communities..."
                    value={communitySearch}
                    onChange={(e) => setCommunitySearch(e.target.value)}
                    className="w-full rounded-lg bg-muted/60 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:bg-muted"
                    autoFocus
                  />
                </div>
                <div className="max-h-60 overflow-y-auto p-1">
                  {filteredCommunities.map((community) => (
                    <button
                      key={community.id}
                      onClick={() => {
                        setSelectedCommunity(community);
                        setShowCommunityDropdown(false);
                        setCommunitySearch("");
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted/60"
                    >
                      <Avatar className="size-7">
                        <AvatarImage src={community.icon || undefined} />
                        <AvatarFallback
                          className="text-[9px] font-bold text-white"
                          style={{
                            backgroundColor: `hsl(${communityHue(community.name)} 72% 50%)`,
                          }}
                        >
                          {community.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">
                        r/{community.name}
                      </span>
                    </button>
                  ))}
                  {filteredCommunities.length === 0 && (
                    <p className="py-4 text-center text-xs text-muted-foreground">
                      No communities found
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="border-b border-border/40 px-5 py-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={300}
            className="w-full bg-transparent text-lg font-semibold text-foreground outline-none placeholder:text-muted-foreground/60"
          />
          <p className="mt-1 text-right text-[11px] text-muted-foreground/60">
            {title.length}/300
          </p>
        </div>

        {/* Content Editor */}
        <div className="px-5 py-3">
          <RichTextEditor
            content={content}
            onChange={setContent}
            placeholder="Write your post content here..."
          />
        </div>

        {/* Tags */}
        <div className="border-t border-border/40 px-5 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Tags
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="rounded-full p-0.5 transition-colors hover:bg-primary/20"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
            {tags.length < 5 && (
              <input
                type="text"
                placeholder={
                  tags.length === 0 ? "Add tags (press Enter)" : "Add more"
                }
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                className="w-40 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
              />
            )}
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground/60">
            <Info className="size-3" />
            Up to 5 tags, press Enter to add
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-5 mb-3 rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between border-t border-border/40 px-5 py-3">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-muted-foreground"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !title.trim() || !selectedCommunity}
            className="gap-2 rounded-full px-6"
          >
            {isSubmitting ? (
              "Posting..."
            ) : (
              <>
                <PenSquare className="size-4" />
                Post
              </>
            )}
          </Button>
        </div>
      </section>

      {/* Tips */}
      <section className="rounded-xl border border-border/40 bg-muted/20 p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground">
          Posting tips
        </h3>
        <ul className="space-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="mt-1 size-1 shrink-0 rounded-full bg-primary/60" />
            Write a clear, descriptive title
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 size-1 shrink-0 rounded-full bg-primary/60" />
            Choose the right community for your post
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 size-1 shrink-0 rounded-full bg-primary/60" />
            Use tags to help others find your content
          </li>
        </ul>
      </section>
    </div>
  );
}
