import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/blog-posts";

export const metadata: Metadata = {
  title: "Win804 Game Blog: Pakistan Account, Payment & Safety Guides",
  description:
    "Read original Win804 Game guides covering registration and login, bonuses and VIP, JazzCash & EasyPaisa wallets, and safety checks for Pakistan.",
  keywords: [
    "Win804 Game blog",
    "Win804 Game registration",
    "Win804 Game login",
    "Win804 Game deposit",
    "Win804 Game withdrawal",
    "Win804 Game bonuses",
    "Win804 Game safety Pakistan",
  ],
  alternates: {
    canonical: "https://win804-game.com.pk/blog",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://win804-game.com.pk/blog",
    title: "Win804 Game Blog: Original Guides for Pakistan",
    description:
      "Original account, payment, bonus, and safety guides researched for Win804 Game users in Pakistan.",
    images: [
      {
        url: "https://win804-game.com.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Win804 Game blog guides for Pakistan",
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-300" aria-current="page">
            Blog
          </li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
          Original Win804 Game research
        </p>
        <h1 className="mb-4 text-3xl font-bold text-accent md:text-5xl">
          Win804 Game Blog
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-gray-300">
          These Win804 Game guides cover account setup, bonuses, JazzCash and
          EasyPaisa wallets, withdrawals, clone APKs, beginner game rules, legal
          awareness and safety for Pakistani readers. Each article answers one
          search intent with original steps instead of repeating the homepage.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {BLOG_POSTS.map((post, index) => (
          <article
            key={post.slug}
            className={`rounded-2xl bg-[#124F30] p-7 transition hover:-translate-y-1 hover:shadow-xl ${
              index === 0
                ? "border-2 border-[#FFD54A]"
                : "border-2 border-emerald-800/50 hover:border-accent"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {index === 0 && (
                <span className="rounded-full bg-[#FFD54A] px-3 py-1 text-xs font-bold text-[#0B3D24]">
                  FEATURED
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {post.category}
              </span>
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
              {post.title}
            </h2>
            <p className="mb-5 leading-7 text-gray-300">{post.summary}</p>
            <div className="mb-5 flex flex-wrap gap-2 text-sm text-gray-400">
              <time dateTime={post.published}>
                {new Date(`${post.published}T12:00:00Z`).toLocaleDateString(
                  "en-PK",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "Asia/Karachi",
                  },
                )}
              </time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-accent hover:underline"
            >
              Read guide →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
