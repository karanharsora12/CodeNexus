"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useTransition } from "react";
import { toggleSavePost } from "@/lib/actions/posts";
import { cn } from "@/lib/utils";

interface SaveButtonProps {
  postId: string;
  initialIsSaved: boolean;
  className?: string;
}

export function SaveButton({ postId, initialIsSaved, className }: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    setIsSaved(!isSaved);

    startTransition(async () => {
      const result = await toggleSavePost(postId);
      if (result.error) {
        // Revert on error
        setIsSaved(isSaved);
        console.error(result.error);
      } else if (result.success) {
        setIsSaved(result.isSaved!);
      }
    });
  };

  return (
    <Button
      variant="ghost"
      onClick={handleToggle}
      disabled={isPending}
      className={cn(
        "gap-2 rounded-full font-medium transition-all",
        isSaved
          ? "text-primary hover:bg-primary/10"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
        className
      )}
    >
      <Bookmark className={cn("size-4", isSaved && "fill-current")} />
      {isSaved ? "Saved" : "Save"}
    </Button>
  );
}
