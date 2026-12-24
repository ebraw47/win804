import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/blog-posts";
import { SITEMAP_PAGES } from "@/lib/sitemapData";

export const metadata: Metadata = {
  title: "Win804 Game Sitemap: All Guides and Pages",
  description:
    "Browse every Win804 Game page on win804-game.com.pk, including download, register, login, deposit, withdraw, safety guides and legal pages.",
  alternates: {
    canonical: "https://win804-game.com.pk/sitemap",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const LABELS: Record<string, string> = {
  "/": "Win804 Game homepage",
  "/download-win804-game": "Download Win804 Game APK",
  "/win804-game-register": "Win804 Game register",
  "/win804-game-login": "Win804 Game login",
  "/deposit-money-in-win804-game": "Deposit money in Win804 Game",
  "/withdraw-money-from-win804-game": "Withdraw money from Win804 Game",
  "/win804-game-for-pc": "Win804 Game for PC",
  "/about-us": "About this Win804 Game guide",
  "/blog": "Win804 Game blog",
  "/contact-us": "Contact",
  "/privacy": "Privacy policy",
  "/disclaimer": "Disclaimer",
  "/sitemap": "HTML sitemap",
};

export default function HtmlSitemapPage() {
  const corePages = SITEMAP_PAGES.filter((page) => !page.path.startsWith("/blog/"));

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
          Win804 Game Sitemap
        </h1>
        <p className="mb-10 text-lg leading-8 text-gray-300">
          This HTML sitemap lists every indexable Win804 Game URL on
          win804-game.com.pk so visitors and crawlers can reach download,
          account, wallet and safety pages from one place.
        </p>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-accent">Main pages</h2>
          <ul className="space-y-2 text-gray-300">
            {corePages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className="text-accent hover:underline">
                  {LABELS[page.path] ?? page.path}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-accent">Blog guides</h2>
          <ul className="space-y-2 text-gray-300">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-accent hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
