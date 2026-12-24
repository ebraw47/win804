import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Win804 Game Disclaimer: Guide Limits and Player Risk",
  description:
    "Read the Win804 Game disclaimer for win804-game.com.pk. This independent guide does not operate the app, guarantee payouts, or replace local legal advice.",
  alternates: {
    canonical: "https://win804-game.com.pk/disclaimer",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Win804 Game Disclaimer",
    description:
      "Independent-guide disclaimer covering Win804 Game information, real-money risk, trademarks and user responsibility.",
    url: "https://win804-game.com.pk/disclaimer",
    siteName: "Win804 Game",
    type: "website",
  },
};

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
              Win804 Game Disclaimer
            </h1>
            <p className="text-lg text-gray-400">
              Last updated: 25 December 2026
            </p>
          </div>

          <div className="rounded-2xl bg-secondary p-8 shadow-xl md:p-12">
            <div className="mb-8 rounded-r-lg border-l-4 border-accent bg-[#124F30] p-6">
              <h2 className="mb-3 text-xl font-bold text-accent">
                Independent guide, not the app operator
              </h2>
              <p className="text-gray-300">
                win804-game.com.pk publishes how-to articles about Win804 Game
                for Pakistani readers. The site does not run game servers, hold
                player balances, approve withdrawals, or provide official
                customer support for the Android app.
              </p>
            </div>

            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Guides on download, registration, login, JazzCash, EasyPaisa,
                bonuses and withdrawals are general information. Screens, limits
                and promo rules inside the live app can change without notice.
                Always confirm the current screen before you send money.
              </p>

              <div className="rounded-xl bg-[#124F30] p-6">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  Real-money risk
                </h2>
                <p className="mb-4">
                  Win804 Game includes real-money features. A session can reduce
                  your balance. Nothing on this website is a salary, investment
                  plan, or promise of profit. Use only money you can afford to
                  lose, and stop if play is harming your finances or wellbeing.
                </p>
                <p>
                  Read{" "}
                  <Link
                    href="/blog/win804-game-legal-status-responsible-play-pakistan"
                    className="text-accent hover:underline"
                  >
                    Win804 Game legal status and responsible play in Pakistan
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/blog/is-win804-game-safe-pakistan"
                    className="text-accent hover:underline"
                  >
                    Is Win804 Game safe in Pakistan?
                  </Link>{" "}
                  before you deposit.
                </p>
              </div>

              <div className="rounded-xl bg-[#124F30] p-6">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  No payout or availability guarantee
                </h2>
                <p>
                  We do not guarantee that a bonus will unlock, that a deposit
                  will credit instantly, or that a withdrawal will arrive in a
                  stated time. Pending cash-outs can follow name mismatch,
                  verification, wagering or maintenance. Troubleshooting notes
                  are in{" "}
                  <Link
                    href="/blog/win804-game-why-withdrawals-fail-delayed"
                    className="text-accent hover:underline"
                  >
                    why Win804 Game withdrawals fail or get delayed
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-xl bg-[#124F30] p-6">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  Third-party downloads and payments
                </h2>
                <p>
                  APK buttons and wallet apps are operated by third parties. You
                  are responsible for checking the file, the domain and the
                  receiving details shown inside the official wallet flow. Never
                  send JazzCash or EasyPaisa funds to a personal number shared
                  in chat.
                </p>
              </div>

              <div className="rounded-xl bg-[#124F30] p-6">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  Trademarks and affiliation
                </h2>
                <p>
                  Win804 Game names, logos and related marks belong to their
                  owners. Mentioning them on this guide does not mean the
                  website is the official operator, and it does not create a
                  partnership with JazzCash, EasyPaisa or any other brand named
                  in the articles.
                </p>
              </div>

              <div className="rounded-xl bg-[#124F30] p-6">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  No legal advice
                </h2>
                <p>
                  Online real-money gaming rules in Pakistan can be complex and
                  may change. This disclaimer is not legal advice. Check the
                  rules that apply to you before using any real-money feature.
                  Adults 18+ only.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-xl border-2 border-accent bg-secondary p-6">
              <h2 className="mb-4 text-2xl font-bold text-white">Questions?</h2>
              <p className="mb-4 text-gray-300">
                For questions about this disclaimer or the guide website, use
                the contact page. For wallet or account issues inside the app,
                use Win804 Game Message Center after you log in.
              </p>
              <Link
                href="/contact-us"
                className="inline-block rounded-full bg-accent px-6 py-3 font-bold text-primary"
              >
                Contact the guide site
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
