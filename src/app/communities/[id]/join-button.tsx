"use client";

import * as React from "react";
import { Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleJoinCommunity } from "@/lib/actions/communities";
import { cn } from "@/lib/utils";

interface JoinButtonProps {
  communityId: string;
  initialIsJoined: boolean;
}

export function JoinButton({ communityId, initialIsJoined }: JoinButtonProps) {
  const [isJoined, setIsJoined] = React.useState(initialIsJoined);
  const [isPending, setIsPending] = React.useState(false);

  const handleToggle = async () => {
    if (isPending) return;
    setIsPending(true);
    const result = await toggleJoinCommunity(communityId);
    if (result.success) {
      setIsJoined(result.isJoined!);
    }
    setIsPending(false);
  };

  return (
    <Button
      variant={isJoined ? "outline" : "default"}
      size="sm"
      className={cn(
        "gap-2 rounded-full px-5 font-semibold",
        isJoined && "border-primary/30 text-primary hover:bg-primary/10",
      )}
      onClick={handleToggle}
      disabled={isPending}
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : isJoined ? (
        <>
          <Check className="size-4" />
          Joined
        </>
      ) : (
        "Join"
      )}
    </Button>
  );
}
