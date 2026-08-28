"use client";

import { useEffect } from "react";
import { recordPostView } from "@/lib/actions/posts";

export function PostViewTracker({ postId }: { postId: string }) {
  useEffect(() => {
    recordPostView(postId).catch(console.error);
  }, [postId]);

  return null;
}
