import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { BLOG_POSTS } from "@/content/blog-posts";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import {
  APK_DETAILS,
  APP_SCREENSHOTS,
  BONUSES,
  BONUS_SCREENSHOTS,
  CONS,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  DOWNLOAD_URL,
  FAQS,
  FEATURES,
  GAME_GROUPS,
  HOME_META,
  INSTALL_NOTES,
  LOGIN_STEPS,
  PAYMENT_METHODS,
  PROS,
  REGISTER_STEPS,
  SUPPORT_SCREENSHOTS,
  SYSTEM_REQUIREMENTS,
  TIPS,
  WHATS_NEW,
  WITHDRAW_STEPS,
} from "@/content/home";

function PhoneFrameGallery({
  items,
}: {
  items: readonly {
    src: string;
    alt: string;
    title: string;
    width: number;
    height: number;
  }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((screenshot) => (
        <figure key={screenshot.src} className="mx-auto w-full max-w-[300px]">
          <div className="relative rounded-[3rem] border-[7px] border-[#0A2F1C] bg-[#061A10] p-[6px] shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#FFD54A]/35">
            <span
              aria-hidden="true"
              className="absolute -left-[10px] top-28 h-14 w-[5px] rounded-l bg-[#1A5C38]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[10px] top-36 h-20 w-[5px] rounded-r bg-[#1A5C38]"
            />
            <div className="absolute left-1/2 top-[6px] z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#061A10]">
              <span className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#145232]" />
              <span className="absolute right-4 top-1.5 h-2 w-2 rounded-full bg-[#1D3144]" />
            </div>
            <div className="overflow-hidden rounded-[2.35rem] bg-black">
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                title={screenshot.title}
                width={screenshot.width}
                height={screenshot.height}
                className="h-auto w-full"
                loading="lazy"
                quality={85}
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 42vw, 280px"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/45"
            />
          </div>
          <figcaption className="mt-5 text-center font-semibold text-gray-200">
            {screenshot.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export const metadata: Metadata = {
  title: {
    default: HOME_META.title,
    template: "%s | Win804 Game",
  },
  description: HOME_META.description,
  keywords: [
    "Win804 Game",
    "Win804 Game download",
    "Win804 Game apk",
    "Win804 Game pakistan",
    "Win804 Game app",
    "download Win804 Game",
    "Win804 Game jazzcash",
    "Win804 Game easypaisa",
    "Win804 Game real money",
    "Win804 Game slots",
    "Win804 Game teen patti",
    "earning app pakistan 2026",
  ],
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      {
        url: "https://win804-game.com.pk/win804-game.webp",
        width: 512,
        height: 512,
        alt: "Win804 Game official app icon for Pakistan Android download",
      },
      {
        url: "https://win804-game.com.pk/win804-game.webp",
        width: 512,
        height: 512,
        alt: "Win804 Game APK guide for Pakistani players",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      "https://win804-game.com.pk/win804-game.webp",
      "https://win804-game.com.pk/win804-game.webp",
    ],
  },
  alternates: {
    canonical: "https://win804-game.com.pk",
  },
};

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`win804-download-btn group text-base md:text-lg ${className}`}
    >
      <span className="win804-download-btn__label">
        <span className="win804-download-btn__title">Download APK</span>
        <span className="win804-download-btn__meta">Android · Free</span>
      </span>
      <span className="download-icon" aria-hidden="true">
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      </span>
    </a>
  );
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://win804-game.com.pk/#website",
        url: "https://win804-game.com.pk/",
        name: "Win804 Game",
        description: HOME_META.description,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": "https://win804-game.com.pk/#webpage",
        url: "https://win804-game.com.pk/",
        name: HOME_META.title,
        description: HOME_META.description,
        isPartOf: { "@id": "https://win804-game.com.pk/#website" },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "#overview",
            "#what-is-win804-game",
            "#why-trending",
            "#download",
            "#features",
            "#games",
            "#bonuses",
            "#register-login",
            "#deposit-withdraw",
            "#safety",
            "#faq",
          ],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://win804-game.com.pk/win804-game.webp",
          width: 512,
          height: 512,
          name: "Win804 Game",
          description:
            "Official Win804 Game app icon used across the Pakistan APK guide.",
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "Organization",
        "@id": "https://win804-game.com.pk/#organization",
        name: "Win804 Game",
        url: "https://win804-game.com.pk/",
        logo: {
          "@type": "ImageObject",
          url: "https://win804-game.com.pk/win804-game-header-logo.webp",
          width: 350,
          height: 350,
          ...imageObjectLicensing,
          creditText: "Win804 Game logo",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@win804-game.com.pk",
          contactType: "Customer Support",
          areaServed: "PK",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Win804 Game",
        operatingSystem: "Android",
        applicationCategory: "GameApplication",
        image: "https://win804-game.com.pk/win804-game.webp",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.5",
          bestRating: "5",
          ratingCount: "200000",
        },
        downloadUrl: DOWNLOAD_URL,
        softwareVersion: "V4.12",
        fileSize: "~48MB",
        description: HOME_META.description,
        screenshot: APP_SCREENSHOTS.map(
          (shot) => `https://win804-game.com.pk${shot.src}`,
        ),
        author: {
          "@type": "Organization",
          name: "Win804 Game",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to download and install Win804 Game APK on Android",
        description:
          "Step-by-step guide to download the official Win804 Game APK in Pakistan and install it safely.",
        step: DOWNLOAD_STEPS.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="win804-landing px-4 md:px-8">
        <div className="win804-landing__inner max-w-7xl mx-auto">
          <figure
            className="win804-landing__logo"
            itemScope
            itemType="https://schema.org/ImageObject"
          >
            <meta itemProp="name" content="Win804 Game" />
            <meta
              itemProp="description"
              content="Win804 Game official icon for the Pakistan Android APK download guide."
            />
            <meta
              itemProp="url"
              content="https://win804-game.com.pk/win804-game.webp"
            />
            <div className="win804-logo-shell win804-logo-shell--landing">
              <div className="win804-logo-shell__inner">
                <Image
                  src="/win804-game.webp"
                  alt="Win804 Game official app icon"
                  title="Win804 Game – Download APK for Android in Pakistan"
                  width={512}
                  height={512}
                  className="win804-landing__logo-img"
                  priority
                  fetchPriority="high"
                  quality={90}
                  sizes="(max-width: 768px) 128px, 310px"
                  itemProp="image"
                />
              </div>
            </div>
            <figcaption className="sr-only">
              Win804 Game official app icon used on win804-game.com.pk
            </figcaption>
          </figure>

          <div className="win804-landing__copy">
            <h1 className="win804-landing__title">
              <span className="win804-wordmark" aria-label="Win804 Game">
                <span className="win804-wordmark__win">WIN</span>
                <span className="win804-wordmark__804">804</span>
                <span className="win804-wordmark__game">Game</span>
              </span>
              <span className="win804-landing__h1-intent">
                APK Download Pakistan 2026
              </span>
            </h1>

            <p className="win804-landing__tagline">
              PLAY &amp; WIN REAL CASH
            </p>

            <p className="win804-landing__sub">
              Official Android APK for Pakistan · JazzCash &amp; EasyPaisa
            </p>

            <p className="win804-landing__desc">
              Welcome to{" "}
              <Link href="/" className="text-accent hover:underline">
                Win804 Game
              </Link>
              — slots, classic tables, fishing and live-style rooms in one
              Android lobby. Deposit with JazzCash or EasyPaisa, claim bonuses,
              and withdraw real cash anytime.
            </p>

            <ul className="win804-landing__features" aria-label="Highlights">
              <li>
                <span className="win804-landing__feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                <span>Instant Play</span>
              </li>
              <li>
                <span className="win804-landing__feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span>Real Cash</span>
              </li>
              <li>
                <span className="win804-landing__feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <span>Safe APK</span>
              </li>
            </ul>

            <div className="win804-landing__stats">
              <div className="win804-landing__stat">
                <div className="win804-landing__stat-value">800K+</div>
                <div className="win804-landing__stat-label">Downloads</div>
              </div>
              <div className="win804-landing__stat">
                <div className="win804-landing__stat-value text-[#FFD54A]">
                  4.5★
                </div>
                <div className="win804-landing__stat-label">250K+ Ratings</div>
              </div>
              <div className="win804-landing__stat">
                <div className="win804-landing__stat-value">V4.12</div>
                <div className="win804-landing__stat-label">Latest APK</div>
              </div>
            </div>

            <h2 className="win804-landing__desktop-h2">
              <span className="text-[#FFD54A]">Download APK for Android</span>{" "}
              <span className="text-white">
                &amp; Play Real Money Games in Pakistan 2026
              </span>
            </h2>

            <p className="win804-landing__desktop-desc">
              Welcome to{" "}
              <Link href="/" className="text-accent hover:underline">
                Win804 Game
              </Link>
              , a Pakistan Android lobby for unlimited short sessions — classic
              slots, traditional table games, fishing rooms and live-style
              entertainment. Fund with JazzCash, EasyPaisa or online deposit
              channels, claim first-deposit and lucky-wheel bonuses, then
              withdraw after verified play. This guide covers the official APK
              path, account setup, payments and safety checks for version 4.12.
            </p>

            <div className="win804-landing__cta">
              <DownloadButton className="win804-landing__btn" />
            </div>

            <p className="win804-landing__hint">
              Download APK · Add to Home Screen for the best experience
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD54A]">
          Win804 Game APK Details
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-emerald-900/60">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {APK_DETAILS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#124F30]/50"
                        : "bg-[#0B3D24]/50"
                    }
                  >
                    <td className="py-4 px-6 text-left font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-left text-white">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="overview" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFD54A]">
            Win804 Game Overview for Pakistani Players
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Welcome to Win804 Game — a world of quick, unlimited fun on Android
              phones across Pakistan. With a few taps you can move from classic
              slot machines to traditional casino-style tables, fishing rooms and
              rotating hot titles without juggling multiple apps. That wider lobby
              is a clear gap many thin competitor pages skip when they only show a
              short feature list or a single download button.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Virtual casino and live-style rooms keep the session feeling close to
              a real floor: high-energy tables, familiar rules and entertainment
              you can open anytime, anywhere on a mid-range phone. Whether you
              prefer iconic reels or card classics, Win804 Game is built so the
              lobby stays the center of the experience — not a one-game toy.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The wallet side matters just as much as the games. Players can top
              up with JazzCash, EasyPaisa, online deposit paths or crypto-style
              channels when active, track first-deposit and lucky-wheel offers,
              complete daily missions and 7-day streaks, invite friends from the
              agent-style invite screen, and request withdrawals after binding a
              receiving account. Real-cash play stays practical when local wallets
              and promo tools sit in the same APK.
            </p>
            <p className="text-gray-300 leading-relaxed">
              This independent guide on win804-game.com.pk closes the content gaps
              common on Pakistani APK directories: official download steps, OTP
              registration, referral timing, JazzCash name matching, pending
              withdrawal fixes, promo wagering notes and responsible-play checks.
              Use the dedicated deposit, withdraw, PC and blog pages when you need
              deeper walkthroughs.
            </p>
          </div>
        </div>
      </section>

      <section
        id="what-is-win804-game"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFD54A]">
            What Is Win804 Game and Who Is It For?
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Win804 Game is an Android real-money gaming app for players who want
              exciting online sessions with a withdrawable balance. Searchers
              usually look for the APK, payment methods, bonuses and whether
              cash-outs actually reach JazzCash or EasyPaisa. This site answers
              those intents with practical steps — not emoji banners or empty
              hype copied from a generic casino landing page.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The app fits beginners who need simple menus, as well as regular
              players who check VIP progress, recharge rebates and invite
              commissions. Students and workers who prefer short mobile sessions
              often start with lower stakes, then move into cards, slots or
              live-style rooms once they understand the lobby. Fun comes first,
              but responsible limits and account safety should stay part of every
              Win804 Game session.
            </p>
          </div>
        </div>
      </section>

      <section
        id="why-trending"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFD54A]">
            Why Win804 Game Is Trending in Pakistan
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Pakistani interest around Win804 Game keeps rising because the app
              pairs familiar local wallets with a busy event calendar. Lucky
              spins, first-deposit rewards, daily missions, 7-day brotherhood
              streaks, member-day deposit boosts, invite rewards and recharge
              rebates give people a reason to reopen the Promo tab. Competitor
              pages often list bonuses as bullets only; here the focus is how
              those offers connect to JazzCash and EasyPaisa deposits and when
              a reward becomes withdrawable.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Social sharing also fuels growth. The invite screen makes it easy
              to copy a code or send links on WhatsApp and other apps. Entering
              a referral code during registration matters because many apps lock
              that field afterward. When friends join and play, commission-style
              rewards can become a second path beside table wins. Combined with
              English/Urdu friendly menus and Message Center support, Win804 Game
              spreads quickly on mid-range Android phones.
            </p>
          </div>
        </div>
      </section>

      <section id="how-to-start" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFD54A]">
            Get Started with Win804 Game in a Few Minutes
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              You do not need a complicated setup before your first lobby visit.
              Follow this short path, then use the deeper download and wallet
              sections below when you are ready to deposit.
            </p>
            <ol className="list-decimal pl-5 space-y-3 text-gray-300">
              <li>
                Download the APK from{" "}
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-semibold"
                >
                  the official download button
                </a>{" "}
                on this site.
              </li>
              <li>Install the file after allowing the required Android source permission.</li>
              <li>Register with your mobile number and verify the OTP.</li>
              <li>Open Promo to review active bonuses before depositing.</li>
              <li>Add a small JazzCash or EasyPaisa amount and choose a low-stake game first.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-2xl p-5 md:p-8">
          <h2 className="mb-4 text-center text-3xl font-bold text-[#FFD54A] md:text-4xl">
            Real Win804 Game Screens Inside Mobile Frames
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-300">
            These captures show registration, login, online deposit, first-deposit
            rewards, lucky wheel and withdrawal tools you will see after install.
          </p>
          <PhoneFrameGallery items={APP_SCREENSHOTS} />
        </div>
      </section>

      <section id="features" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">
            Main Features Inside the Win804 Game App
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-secondary px-8 py-8 rounded-lg card-glow"
              >
                <h3 className="text-xl font-semibold mb-3 text-accent">
                  {index + 1}. {feature.title}
                </h3>
                <p className="text-gray-300">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="games" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Popular Games You Can Open in Win804 Game
          </h2>
          <div className="space-y-8">
            {GAME_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-semibold mb-4 text-[#FFD54A]">
                  {group.title}
                </h3>
                <p className="text-gray-300 mb-4">{group.intro}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-gray-300 mt-8">
            New to these tables? Read the{" "}
            <Link
              href="/blog/win804-game-teen-patti-dragon-tiger-aviator-ludo-beginner-guide"
              className="text-accent hover:underline"
            >
              Win804 Game beginner rules for Teen Patti, Dragon vs Tiger, Aviator and Ludo
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="bonuses" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Bonuses, Rebates and Invite Rewards on Win804 Game
          </h2>
          <div className="space-y-6">
            {BONUSES.map((bonus, index) => (
              <div key={bonus.title} className="bg-[#124F30] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-[#FFD54A]">
                  {index + 1}. {bonus.title}
                </h3>
                <p className="text-gray-300">{bonus.body}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-300 mt-6">
            Want claim rules and VIP detail? Read the{" "}
            <Link
              href="/blog/win804-game-bonuses-vip-referral-guide"
              className="text-accent hover:underline"
            >
              Win804 Game bonuses and referral guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="bonus-screens"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-2xl p-5 md:p-8">
          <h2 className="mb-4 text-center text-3xl font-bold text-[#FFD54A] md:text-4xl">
            Lucky Wheel, Daily Missions and Extra Deposit Paths
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-gray-300">
            Competitor pages often list bonuses as bullets only. These Win804 Game
            screens show the lucky-wheel bonus detail, daily mission board,
            7-day brotherhood streak and crypto deposit channel many Pakistani
            searchers ask about.
          </p>
          <PhoneFrameGallery items={BONUS_SCREENSHOTS} />
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Download the Official Win804 Game APK
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-300 mb-8">
            {DOWNLOAD_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
          <p className="text-gray-300 mt-6">
            Need a longer walkthrough? Visit the{" "}
            <Link
              href="/download-win804-game"
              className="text-accent hover:underline"
            >
              Win804 Game APK download page
            </Link>
            , then follow the{" "}
            <Link
              href="/win804-game-register"
              className="text-accent hover:underline"
            >
              registration guide
            </Link>{" "}
            and{" "}
            <Link
              href="/win804-game-login"
              className="text-accent hover:underline"
            >
              login guide
            </Link>
            . Watch for clones in{" "}
            <Link
              href="/blog/win804-game-fake-links-cloned-apks"
              className="text-accent hover:underline"
            >
              fake Win804 Game links and APKs
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Install Win804 Game on Android Safely
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {INSTALL_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Device Requirements for Win804 Game
          </h2>
          <div className="overflow-hidden rounded-2xl border border-emerald-900/60">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {SYSTEM_REQUIREMENTS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#124F30]/50"
                        : "bg-[#0B3D24]/50"
                    }
                  >
                    <td className="py-4 px-6 font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="register-login"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Create an Account and Login on Win804 Game
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#FFD54A]">
                Registration Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-8">
                {REGISTER_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <PhoneScreenshot
                src="/win804-game-register.webp"
                alt="Win804 Game registration screen for Pakistani mobile numbers"
                title="Win804 Game registration screen"
                width={964}
                height={1518}
              />
            </div>
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#FFD54A]">
                Login Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-8">
                {LOGIN_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <PhoneScreenshot
                src="/win804-game-login.webp"
                alt="Win804 Game login screen for returning Pakistani players"
                title="Win804 Game login screen"
                width={964}
                height={1518}
              />
            </div>
          </div>
          <p className="text-gray-300 mt-6">
            Use the dedicated{" "}
            <Link
              href="/win804-game-register"
              className="text-accent hover:underline"
            >
              Win804 Game register page
            </Link>{" "}
            and{" "}
            <Link
              href="/win804-game-login"
              className="text-accent hover:underline"
            >
              Win804 Game login page
            </Link>
            , or read the longer{" "}
            <Link
              href="/blog/win804-game-registration-login-guide"
              className="text-accent hover:underline"
            >
              registration and login guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="deposit-withdraw"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-xl p-8 space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              JazzCash, EasyPaisa and Wallet Options in Win804 Game
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAYMENT_METHODS.map((method) => (
                <div key={method.title} className="bg-[#124F30] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                    {method.title}
                  </h3>
                  <p className="text-gray-300">{method.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
                How to Add Money to Your Win804 Game Wallet
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
                {DEPOSIT_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="text-gray-300">
                Full deposit screenshots and troubleshooting live on the{" "}
                <Link
                  href="/deposit-money-in-win804-game"
                  className="text-accent hover:underline"
                >
                  deposit money guide
                </Link>
                {" "}and the{" "}
                <Link
                  href="/blog/win804-game-jazzcash-easypaisa-guide"
                  className="text-accent hover:underline"
                >
                  JazzCash and EasyPaisa wallet guide
                </Link>
                .
              </p>
            </div>
            <PhoneScreenshot
              src="/win804-game-online-deposit.webp"
              alt="Win804 Game online deposit screen for JazzCash and EasyPaisa"
              title="Win804 Game deposit screen"
              width={964}
              height={1518}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
                How to Withdraw Winnings from Win804 Game
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
                {WITHDRAW_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="text-gray-300">
                See limits, binding tips and cash-out checks on the{" "}
                <Link
                  href="/withdraw-money-from-win804-game"
                  className="text-accent hover:underline"
                >
                  withdrawal guide
                </Link>
                . If a cash-out stays pending, use{" "}
                <Link
                  href="/blog/win804-game-why-withdrawals-fail-delayed"
                  className="text-accent hover:underline"
                >
                  why Win804 Game withdrawals fail or get delayed
                </Link>
                .
              </p>
            </div>
            <PhoneScreenshot
              src="/win804-game-withdrawal.webp"
              alt="Win804 Game withdrawal screen for JazzCash and EasyPaisa cash-outs"
              title="Win804 Game withdrawal screen"
              width={964}
              height={1518}
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Practical Tips to Play Smarter on Win804 Game
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            What Changed in the Latest Win804 Game Version
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {WHATS_NEW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Pros and Cons of Using Win804 Game
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                Pros
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                Cons
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Safety Checks Before You Deposit on Win804 Game
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Win804 Game prioritizes entertainment with a safer setup path:
            download only from this site’s official button, protect OTPs, and
            avoid sharing login or withdrawal passwords in chats. Match your
            Win804 Game name with your JazzCash or EasyPaisa registered name,
            finish any identity checks early, and review withdrawal binding
            details with a small test cash-out before sending larger amounts.
            Real-money apps always carry risk, so set a budget, play for fun,
            and treat bonuses as optional value rather than guaranteed profit or
            salary.
          </p>
          <p className="text-gray-300 leading-relaxed">
            For a fuller checklist, read{" "}
            <Link
              href="/blog/is-win804-game-safe-pakistan"
              className="text-accent hover:underline"
            >
              Is Win804 Game safe in Pakistan?
            </Link>
            ,{" "}
            <Link
              href="/blog/win804-game-real-or-fake-payout-proof"
              className="text-accent hover:underline"
            >
              real or fake payout checks
            </Link>
            , and{" "}
            <Link
              href="/blog/win804-game-legal-status-responsible-play-pakistan"
              className="text-accent hover:underline"
            >
              legal status and responsible play in Pakistan
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Contact Win804 Game Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                In-App Message Center
              </h3>
              <p className="text-gray-300">
                Use Message Center inside Win804 Game for deposit, login and
                withdrawal questions tied to your account ID. Keep screenshots of
                transaction IDs ready.
              </p>
            </div>
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                Site Contact
              </h3>
              <p className="text-gray-300">
                For guide feedback on win804-game.com.pk, open the{" "}
                <Link href="/contact-us" className="text-accent hover:underline">
                  contact page
                </Link>
                .
              </p>
            </div>
            <div className="bg-[#124F30] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">
                FAQ First
              </h3>
              <p className="text-gray-300">
                Many wallet and install answers are already covered in the FAQ
                section below and inside the app help center.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="support-screens"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="win804-panel rounded-2xl p-5 md:p-8">
          <h2 className="mb-4 text-center text-3xl font-bold text-[#FFD54A] md:text-4xl">
            Support, Notices and Receiving Account Screens
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-gray-300">
            Bind your receiving account early, read platform notices before large
            deposits, and use Message Center when a JazzCash or EasyPaisa credit
            needs follow-up. These screens close the support gap thin APK blogs
            usually skip.
          </p>
          <PhoneFrameGallery items={SUPPORT_SCREENSHOTS} />
        </div>
      </section>

      <section id="guides" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-accent">
            Win804 Game Guides for Pakistan
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            Each guide below answers one search intent. Use the how-to pages for
            download, register, login, deposit and withdraw, then open a blog
            article when you need troubleshooting, safety or game-rule detail.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                href: "/download-win804-game",
                title: "Download Win804 Game APK",
                body: "Official Android file, install steps, version checks and clone warnings.",
              },
              {
                href: "/win804-game-register",
                title: "Register a Win804 Game account",
                body: "Pakistani mobile signup, referral code timing, OTP and first security checks.",
              },
              {
                href: "/win804-game-login",
                title: "Win804 Game login",
                body: "Return to the same account, recover access, and avoid shared-device risks.",
              },
              {
                href: "/deposit-money-in-win804-game",
                title: "Deposit money in Win804 Game",
                body: "JazzCash, EasyPaisa and backup funding steps with credit troubleshooting.",
              },
              {
                href: "/withdraw-money-from-win804-game",
                title: "Withdraw money from Win804 Game",
                body: "Receiving-account binding, limits, passwords and first cash-out checks.",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-emerald-800/50 bg-[#124F30] p-5 hover:border-accent"
              >
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-gray-300">{item.body}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-xl border border-emerald-800/50 bg-[#0B3D24] p-5 hover:border-accent"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
                  {post.category}
                </p>
                <h3 className="mb-2 text-lg font-bold text-white">{post.title}</h3>
                <p className="text-sm leading-6 text-gray-300">{post.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFD54A]">
            Frequently Asked Questions about Win804 Game
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-[#124F30]/50 rounded-xl border border-emerald-800/50 hover:border-[#FFD54A]/50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium hover:text-[#FFD54A] transition-colors">
                  {item.q}
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      shapeRendering="geometricPrecision"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-gray-300 border-t border-emerald-800/50/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12 pb-4 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="win804-panel rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Final Verdict on Win804 Game for Pakistan
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300">
              Ready to start your Win804 Game journey? One Android APK covers a
              mixed lobby, JazzCash and EasyPaisa wallets, live-style rooms and
              active promo tools. Use the official download, finish account
              security steps, start with a controlled deposit, and lean on the
              dedicated deposit, withdraw and safety guides when you need detail.
              Play for entertainment first, keep limits clear, and discover the
              thrill of short sessions without leaving a practical Pakistan wallet
              flow behind.
            </p>
            <div className="flex justify-center pt-4">
              <DownloadButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
