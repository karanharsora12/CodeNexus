export interface Post {
  id: string;
  community: string;
  author: string;
  timeAgo: string;
  title: string;
  excerpt: string;
  tags: string[];
  commentCount: number;
  upvotes: number;
}

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown, MessageSquare, Share2, Bookmark, MoreHorizontal } from "lucide-react"

export function PostCard({ post }: { post: Post }) {
  return (
    <Card className="overflow-hidden border-border/40 hover:border-border transition-colors bg-card/60 backdrop-blur-sm group shadow-sm hover:shadow-md">
      <div className="flex flex-col sm:flex-row">
        
        {/* Voting Column - Left on Desktop, Top on Mobile (we'll keep it left but adjust for mobile if needed, usually Reddit puts it left. For mobile, it's often at the bottom or left. Let's do left for sm+, and flex-row on mobile bottom) */}
        <div className="hidden sm:flex flex-col items-center p-3 bg-muted/20 border-r border-border/10 w-14 shrink-0">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-orange-500/10 hover:text-orange-500">
            <ChevronUp className="h-5 w-5" />
          </Button>
          <span className="text-sm font-bold my-1">{post.upvotes}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-blue-500/10 hover:text-blue-500">
            <ChevronDown className="h-5 w-5" />
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0 gap-4">
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                <span className="font-semibold text-foreground hover:underline cursor-pointer">{post.community}</span>
                <span>•</span>
                <span>Posted by <span className="hover:underline cursor-pointer">{post.author}</span></span>
                <span>•</span>
                <span>{post.timeAgo}</span>
              </div>
              <h3 className="text-lg font-semibold leading-tight text-card-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h3>
            </div>
            
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-4 pt-1 pb-3">
            <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {post.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="font-normal text-xs bg-muted/50 hover:bg-muted">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
          
          <CardFooter className="p-2 px-4 flex items-center justify-between sm:justify-start gap-1 sm:gap-4 border-t border-border/10 bg-muted/10">
            {/* Mobile voting controls */}
            <div className="flex items-center sm:hidden bg-muted/30 rounded-full">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <ChevronUp className="h-4 w-4" />
              </Button>
              <span className="text-xs font-bold px-1">{post.upvotes}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>

            <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:bg-muted/50 rounded-full">
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs sm:text-sm">{post.commentCount} <span className="hidden sm:inline">Comments</span></span>
            </Button>
            
            <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:bg-muted/50 rounded-full hidden sm:flex">
              <Share2 className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Share</span>
            </Button>
            
            <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:bg-muted/50 rounded-full">
              <Bookmark className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Save</span>
            </Button>
            
            <Button variant="ghost" size="icon" className="h-8 w-8 sm:hidden text-muted-foreground rounded-full">
              <Share2 className="h-4 w-4" />
            </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  )
}
