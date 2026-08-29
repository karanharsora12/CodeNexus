import {
  HelpCircle,
  Search,
  MessageSquare,
  Users,
  Shield,
  Code2,
  Mail,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Bug,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help - DevNexus",
  description: "Get help with using DevNexus, the developer community platform.",
};

const faqSections = [
  {
    title: "Getting Started",
    icon: BookOpen,
    items: [
      {
        q: "What is DevNexus?",
        a: "DevNexus is a developer community platform where you can share knowledge, ask questions, and connect with other developers worldwide.",
      },
      {
        q: "How do I create an account?",
        a: "Click the Register button in the top right corner. Enter your email and we'll send you a verification code. No password needed!",
      },
      {
        q: "How do I log in?",
        a: "Click Log In, enter your registered email, and we'll send you a one-time code to access your account.",
      },
    ],
  },
  {
    title: "Posting & Communities",
    icon: MessageSquare,
    items: [
      {
        q: "How do I create a post?",
        a: "Click the Create button in the navbar or the 'New Post' button in the sidebar. Choose a community, write your title and content, add tags, and hit Post.",
      },
      {
        q: "How do I join a community?",
        a: "Navigate to the Communities page from the sidebar, find a community you're interested in, and click the Join button.",
      },
      {
        q: "Can I create my own community?",
        a: "Yes! Go to Communities and click 'Start a community'. Give it a name and description to get started.",
      },
      {
        q: "How do I save a post for later?",
        a: "Click the bookmark icon on any post card. Saved posts appear in your Saved page accessible from the sidebar.",
      },
    ],
  },
  {
    title: "Account & Settings",
    icon: Shield,
    items: [
      {
        q: "How do I edit my profile?",
        a: "Go to your Profile page from the sidebar and click the Edit Profile button. You can update your name and profile picture.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. We use secure JWT-based authentication and never store passwords. Your data is encrypted and protected.",
      },
      {
        q: "How do I delete my account?",
        a: "Contact our support team at support@devnexus.com and we'll help you delete your account and all associated data.",
      },
    ],
  },
  {
    title: "Community Guidelines",
    icon: Lightbulb,
    items: [
      {
        q: "What are the community rules?",
        a: "Be respectful, share knowledge openly, no spam or self-promotion, and keep discussions relevant to the developer community.",
      },
      {
        q: "How do I report content?",
        a: "Click the More options (three dots) on any post or comment and select Report. Our moderation team will review it.",
      },
      {
        q: "What happens if I violate the rules?",
        a: "We issue warnings for minor violations. Repeated or severe violations may result in temporary or permanent suspension.",
      },
    ],
  },
];

const quickLinks = [
  {
    icon: Users,
    title: "Communities",
    description: "Browse and join developer communities",
    href: "/communities",
  },
  {
    icon: Code2,
    title: "Explore",
    description: "Discover trending topics and posts",
    href: "/explore",
  },
  {
    icon: BookOpen,
    title: "Popular",
    description: "See what's hot in the community",
    href: "/popular",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <HelpCircle className="size-5" />
          </span>
          Help Center
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Find answers to common questions or reach out to our support team.
        </p>
      </section>

      {/* Quick Links */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card p-4 transition-all duration-150 hover:border-border hover:bg-muted/30"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                  {link.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {link.description}
                </p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* FAQ Sections */}
      <div className="flex flex-col gap-6 pb-10">
        {faqSections.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.title}>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-md bg-muted text-muted-foreground">
                  <Icon className="size-4" />
                </span>
                <h2 className="text-base font-bold text-foreground">
                  {section.title}
                </h2>
              </div>
              <div className="divide-y divide-border/40 rounded-xl border border-border/60 bg-card">
                {section.items.map((item, idx) => (
                  <details
                    key={idx}
                    className="group cursor-pointer"
                  >
                    <summary className="flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted/30 [&::-webkit-details-marker]:hidden [&::marker]:hidden">
                      <span>{item.q}</span>
                      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-90" />
                    </summary>
                    <div className="px-4 pb-3">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Contact Section */}
      <section className="rounded-2xl border border-primary/20 bg-primary/[0.03] p-6 text-center">
        <span className="mb-3 inline-grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
          <Mail className="size-5" />
        </span>
        <h3 className="mb-1 text-lg font-bold text-foreground">
          Still need help?
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Our support team is here to assist you with any questions.
        </p>
        <a
          href="mailto:support@devnexus.com"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Mail className="size-4" />
          Contact Support
        </a>
      </section>
    </div>
  );
}
