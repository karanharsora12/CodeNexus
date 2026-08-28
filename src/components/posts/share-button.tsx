"use client"

import { Share2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ShareButtonProps {
  url?: string
  className?: string
}

export function ShareButton({ url, className }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    try {
      const shareUrl = url || window.location.href
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy url: ", err)
    }
  }

  return (
    <Button
      variant="ghost"
      onClick={handleShare}
      className={cn(
        "gap-2 rounded-full font-medium transition-all",
        copied 
          ? "text-green-500 bg-green-500/10 hover:bg-green-500/20 hover:text-green-600 dark:text-green-400 dark:hover:text-green-300"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
        className
      )}
    >
      {copied ? (
        <Check className="size-4" />
      ) : (
        <Share2 className="size-4" />
      )}
      {copied ? "Copied!" : "Share"}
    </Button>
  )
}
