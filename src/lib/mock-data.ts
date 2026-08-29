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
    community: "d/nextjs",
    author: "Karan Harsora",
    timeAgo: "3h ago",
    title: "How should I structure a large Next.js application (App Router)?",
    excerpt:
      "Large applications can become difficult to maintain when components and business logic are mixed. I've been experimenting with atomic design and feature-based folders, but I'm curious what everyone else is doing for massive Next 14/15 projects.",
    tags: ["Next.js", "Architecture", "TypeScript"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "2",
    community: "d/javascript",
    author: "Karan Harsora",
    timeAgo: "5h ago",
    title: "What JavaScript feature changed the way you write code?",
    excerpt:
      'For me, it was optional chaining and nullish coalescing. It removed so much boilerplate checking. What was your "aha" moment feature in recent JS history? (ES6 doesn\'t count, we all know arrow functions are the GOAT).',
    tags: ["JavaScript", "Discussion"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "3",
    community: "d/devops",
    author: "Karan Harsora",
    timeAgo: "8h ago",
    title: "What's your preferred deployment setup for a small SaaS?",
    excerpt:
      "I'm starting a new micro-SaaS and want to avoid massive AWS bills and complex Kubernetes setups from day one. Looking for recommendations that balance ease of use and cost. Thinking of Vercel or Railway.",
    tags: ["DevOps", "SaaS", "Deployment"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "4",
    community: "d/react",
    author: "Karan Harsora",
    timeAgo: "12h ago",
    title: "Understanding React Server Components in Practice",
    excerpt:
      "I've read the docs, but seeing how RSCs fit into an actual production app with auth and data mutations is still fuzzy. Does anyone have a good open-source example of a fully RSC app with real DB and Auth?",
    tags: ["React", "RSC", "Tutorials"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "5",
    community: "d/rust",
    author: "Karan Harsora",
    timeAgo: "1d ago",
    title: "Is Rust worth learning for a Web Developer in 2026?",
    excerpt:
      "I've been writing Node.js and TypeScript for the last 5 years. I keep hearing about Rust being the 'most loved language', and with tools like Turbopack and SWC being written in Rust, I wonder if I should pick it up. Thoughts?",
    tags: ["Rust", "Career", "WebDev"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "6",
    community: "d/ai",
    author: "Karan Harsora",
    timeAgo: "2d ago",
    title: "Best practices for writing prompts for LLM-assisted coding?",
    excerpt:
      "I feel like I'm either giving the model too much context and it gets confused, or too little and it hallucinates. What's your framework for getting the best code output from Claude or GPT-4?",
    tags: ["AI", "LLM", "Productivity"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "7",
    community: "d/systemdesign",
    author: "Karan Harsora",
    timeAgo: "2d ago",
    title: "How does Discord scale its real-time messaging?",
    excerpt:
      "I read their blog post about moving from Go to Rust for their Read States service, but I'm curious about the actual websocket routing. Does anyone know how they handle millions of concurrent connections across different channels?",
    tags: ["SystemDesign", "Architecture", "Scaling"],
    commentCount: 0,
    upvotes: 0,
  },
  {
    id: "8",
    community: "d/css",
    author: "Karan Harsora",
    timeAgo: "3d ago",
    title: "Tailwind vs Vanilla CSS Modules in 2026",
    excerpt:
      "Now that native CSS has nesting, scope, and container queries, do you feel Tailwind is still necessary? I love Tailwind's design system constraints, but writing pure CSS is starting to feel good again.",
    tags: ["CSS", "Tailwind", "Discussion"],
    commentCount: 0,
    upvotes: 0,
  }
];

export const mockTrendingCommunities: Community[] = [
  { id: "c1", name: "d/nextjs", category: "Next.js", description: "The React framework for the web. Discuss features, routing, and Vercel deployments.", memberCount: "125K" },
  { id: "c2", name: "d/react", category: "React", description: "A JavaScript library for building user interfaces.", memberCount: "320K" },
  { id: "c3", name: "d/javascript", category: "JavaScript", description: "All things JavaScript. From ES6 to the latest TC39 proposals.", memberCount: "580K" },
  { id: "c4", name: "d/typescript", category: "JavaScript", description: "JavaScript with syntax for types. Share tips, trick, and complex generics.", memberCount: "210K" },
  { id: "c5", name: "d/webdev", category: "Open Source", description: "A community for web developers spanning all frontend and backend stacks.", memberCount: "1.2M" },
  { id: "c6", name: "d/rust", category: "Open Source", description: "A language empowering everyone to build reliable and efficient software.", memberCount: "340K" },
  { id: "c7", name: "d/ai", category: "AI", description: "Artificial Intelligence, Machine Learning, and LLMs for developers.", memberCount: "890K" },
  { id: "c8", name: "d/systemdesign", category: "DevOps", description: "Discuss large-scale system architectures and engineering tradeoffs.", memberCount: "450K" },
  { id: "c9", name: "d/css", category: "Open Source", description: "Cascading Style Sheets, preprocessors, and styling frameworks.", memberCount: "290K" },
];

export const trendingDiscussions = [
  "Next.js App Router performance",
  "React Server Components best practices",
  "AI coding workflows with Claude",
  "Postgres vs MongoDB for SaaS",
  "Advanced TypeScript generics",
  "Rust in the Frontend tooling",
];
