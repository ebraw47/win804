import { BLOG_POSTS } from "@/content/blog-posts";

export const SITE_URL = "https://win804-game.com.pk";
const LAST_MODIFIED = "2026-12-25";

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

const corePages: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: [
      {
        path: "/feature/og-image.webp",
        title: "Win804 Game official brand image",
        caption: "Win804 Game brand artwork for the Pakistan Android APK guide",
      },
      {
        path: "/win804-game.webp",
        title: "Win804 Game app icon",
        caption: "Win804 Game official Android app icon used on the homepage hero",
      },
      {
        path: "/win804-game-header-logo.webp",
        title: "Win804 Game official logo",
        caption: "Official Win804 Game header logo",
      },
      {
        path: "/win804-game-register.webp",
        title: "Win804 Game registration screen",
        caption: "Win804 Game register flow for Pakistani mobile numbers",
      },
      {
        path: "/win804-game-login.webp",
        title: "Win804 Game login screen",
        caption: "Win804 Game login with mobile number and password",
      },
      {
        path: "/win804-game-online-deposit.webp",
        title: "Win804 Game deposit screen",
        caption: "Win804 Game online deposit options including local wallets",
      },
      {
        path: "/win804-game-lucky-wheel.webp",
        title: "Win804 Game lucky wheel",
        caption: "Win804 Game lucky wheel bonus spin screen",
      },
      {
        path: "/win804-game-withdrawal.webp",
        title: "Win804 Game withdrawal screen",
        caption: "Win804 Game withdrawal flow for JazzCash and EasyPaisa",
      },
    ],
  },
  {
    path: "/download-win804-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/win804-game-registration-success.webp",
        title: "Download Win804 Game APK",
        caption: "Win804 Game registration success after installing the Android APK",
      },
    ],
  },
  {
    path: "/win804-game-register",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/win804-game-register.webp",
        title: "Register a Win804 Game account",
        caption: "Win804 Game registration screen for Pakistani mobile numbers",
      },
    ],
  },
  {
    path: "/win804-game-login",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/win804-game-login.webp",
        title: "Log in to Win804 Game",
        caption: "Win804 Game login screen with mobile number and password fields",
      },
    ],
  },
  {
    path: "/deposit-money-in-win804-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/win804-game-online-deposit.webp",
        title: "Deposit money in Win804 Game",
        caption: "Win804 Game deposit methods and PKR amount selection screen",
      },
    ],
  },
  {
    path: "/withdraw-money-from-win804-game",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/win804-game-withdrawal.webp",
        title: "Withdraw money from Win804 Game",
        caption: "Win804 Game withdrawal and receiving account controls",
      },
    ],
  },
  {
    path: "/win804-game-for-pc",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [
      {
        path: "/win804-game-login.webp",
        title: "Win804 Game for PC",
        caption: "Win804 Game Android login displayed through a Windows emulator",
      },
    ],
  },
  {
    path: "/about-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      {
        path: "/win804-game-header-logo.webp",
        title: "About the Win804 Game APK guide",
        caption: "Official Win804 Game logo used by the independent APK guide",
      },
    ],
  },
  {
    path: "/blog",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/contact-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/sitemap",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.4,
  },
];

const blogImages: Record<string, SitemapImage[]> = {
  "win804-game-registration-login-guide": [
    {
      path: "/win804-game-register.webp",
      title: "Win804 Game registration and login",
      caption: "Win804 Game registration screen used for login and security settings",
    },
  ],
  "win804-game-bonuses-vip-referral-guide": [
    {
      path: "/win804-game-lucky-wheel.webp",
      title: "Win804 Game bonuses and lucky wheel",
      caption: "Win804 Game lucky wheel and promotional rewards screen",
    },
  ],
  "win804-game-jazzcash-easypaisa-guide": [
    {
      path: "/win804-game-online-deposit.webp",
      title: "Win804 Game JazzCash and EasyPaisa guide",
      caption: "Win804 Game deposit screen for JazzCash and EasyPaisa wallets",
    },
  ],
  "win804-game-real-or-fake-payout-proof": [
    {
      path: "/win804-game-first-deposit-reward.webp",
      title: "Win804 Game real or fake payout checks",
      caption: "Win804 Game first-deposit reward screen used when reviewing bonus unlock and wagering",
    },
  ],
  "win804-game-why-withdrawals-fail-delayed": [
    {
      path: "/win804-game-withdrawal.webp",
      title: "Win804 Game withdrawal delay guide",
      caption: "Win804 Game withdrawal screen for JazzCash and EasyPaisa pending cash-outs",
    },
  ],
  "win804-game-fake-links-cloned-apks": [
    {
      path: "/win804-game-platform-notice.webp",
      title: "Win804 Game fake link and cloned APK warnings",
      caption: "Win804 Game platform notice used when verifying official updates and alerts",
    },
  ],
  "win804-game-teen-patti-dragon-tiger-aviator-ludo-beginner-guide": [
    {
      path: "/win804-game-lucky-wheel.webp",
      title: "Win804 Game beginner card and crash guide",
      caption: "Win804 Game promotions screen near popular beginner game rooms",
    },
  ],
  "win804-game-legal-status-responsible-play-pakistan": [
    {
      path: "/win804-game-receiving-account.webp",
      title: "Win804 Game legal status and responsible play",
      caption: "Win804 Game receiving account screen used with responsible wallet habits",
    },
  ],
  "is-win804-game-safe-pakistan": [
    {
      path: "/win804-game-platform-notice.webp",
      title: "Win804 Game safety checks",
      caption: "Win804 Game platform notice screen used when reviewing alerts and activity",
    },
  ],
};

const blogPages: SitemapPage[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  lastModified: post.modified,
  changeFrequency: "monthly" as const,
  priority: 0.7,
  images: blogImages[post.slug],
}));

export const SITEMAP_PAGES = [...corePages, ...blogPages];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
