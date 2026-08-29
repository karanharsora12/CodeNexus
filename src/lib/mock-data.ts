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

export interface Community {
  id: string;
  name: string;
  category?: string;
  description?: string;
  memberCount: string;
  icon?: string;
}

export const mockPosts: Post[] = [
  {
    id: "1",
    community: "r/nextjs",
    author: "Alex Morgan",
    timeAgo: "3h ago",
    title: "How should I structure a large Next.js application?",
    excerpt:
      "Large applications can become difficult to maintain when components and business logic are mixed. I've been experimenting with atomic design and feature-based folders, but I'm curious what everyone else is doing.",
    tags: ["Next.js", "Architecture", "TypeScript"],
    commentCount: 48,
    upvotes: 245,
  },
  {
    id: "2",
    community: "r/javascript",
    author: "Sam Rivera",
    timeAgo: "5h ago",
    title: "What JavaScript feature changed the way you write code?",
    excerpt:
      'For me, it was optional chaining and nullish coalescing. It removed so much boilerplate checking. What was your "aha" moment feature in recent JS history?',
    tags: ["JavaScript", "Discussion"],
    commentCount: 120,
    upvotes: 532,
  },
  {
    id: "3",
    community: "r/devops",
    author: "Taylor Smith",
    timeAgo: "8h ago",
    title: "What's your preferred deployment setup for a small SaaS?",
    excerpt:
      "I'm starting a new micro-SaaS and want to avoid massive AWS bills and complex Kubernetes setups from day one. Looking for recommendations that balance ease of use and cost.",
    tags: ["DevOps", "SaaS", "Deployment"],
    commentCount: 89,
    upvotes: 310,
  },
  {
    id: "4",
    community: "r/react",
    author: "Jordan Lee",
    timeAgo: "12h ago",
    title: "Understanding React Server Components in Practice",
    excerpt:
      "I've read the docs, but seeing how RSCs fit into an actual production app with auth and data mutations is still fuzzy. Does anyone have a good open-source example?",
    tags: ["React", "RSC", "Tutorials"],
    commentCount: 56,
    upvotes: 198,
  },
];

export const mockTrendingCommunities: Community[] = [
  { id: "c1", name: "r/nextjs", category: "Next.js", description: "The React framework for the web.", memberCount: "125K" },
  { id: "c2", name: "r/react", category: "React", description: "A JavaScript library for building user interfaces.", memberCount: "320K" },
  { id: "c3", name: "r/javascript", category: "JavaScript", description: "All things JavaScript.", memberCount: "580K" },
  { id: "c4", name: "r/typescript", category: "JavaScript", description: "JavaScript with syntax for types.", memberCount: "210K" },
  { id: "c5", name: "r/webdev", category: "Open Source", description: "A community for web developers.", memberCount: "1.2M" },
];

export const trendingDiscussions = [
  "Next.js architecture patterns",
  "React Server Components",
  "AI coding workflows",
  "Best database for SaaS",
  "TypeScript tips",
];
