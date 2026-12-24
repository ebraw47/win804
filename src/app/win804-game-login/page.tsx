import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL, LOGIN_STEPS } from "@/content/home";

export const metadata: Metadata = {
  title: "Win804 Game Login: Sign In Safely in Pakistan 2026",
  description:
    "Log in to Win804 Game with your registered Pakistani mobile number. Fix OTP, password and device issues, then secure the account before wallet use.",
  alternates: {
    canonical: "https://win804-game.com.pk/win804-game-login",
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
    title: "Win804 Game Login Guide for Pakistan",
    description:
      "Sign in to Win804 Game, recover a forgotten password, and keep OTP codes private.",
    url: "https://win804-game.com.pk/win804-game-login",
    siteName: "Win804 Game",
    type: "website",
    images: [
      {
        url: "https://win804-game.com.pk/win804-game-login.webp",
        width: 964,
        height: 1518,
        alt: "Win804 Game login screen with mobile number and password fields",
      },
    ],
  },
};

const FAQS = [
  {
    q: "I forgot my Win804 Game password. What should I do?",
    a: "Use the recovery option on the official login screen. Do not create a second account, and do not send your OTP to anyone offering to unlock the account in chat.",
  },
  {
    q: "Why does Win804 Game say the password is wrong?",
    a: "Check extra spaces, keyboard language, and whether you are using the same number from registration. If recovery fails because the old SIM is gone, contact in-app Message Center with only the details support requests.",
  },
  {
    q: "Is it safe to stay logged in on a shared phone?",
    a: "No. Log out after each session, avoid saving the password, and review unknown devices in security settings if that option is available.",
  },
];

export default function LoginPage() {
  return (
    <article className="min-h-screen bg-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to log in to Win804 Game",
            description:
              "Sign in to Win804 Game with the registered Pakistani mobile number and password.",
            step: LOGIN_STEPS.map((text, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              text,
            })),
          }),
        }}
      />

      <section className="px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            Win804 Game Login: Sign In to Your Pakistan Account
          </h1>
          <p className="text-lg leading-8 text-gray-300">
            Use the same mobile number and password created during{" "}
            <Link
              href="/win804-game-register"
              className="font-semibold text-accent hover:underline"
            >
              Win804 Game registration
            </Link>
            . Official login happens inside the APK, not on random pages that
            copy the Win804 Game name.
          </p>
        </div>
      </section>

      <section className="px-4 pb-12 md:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <PhoneScreenshot
            src="/win804-game-login.webp"
            alt="Win804 Game login screen with mobile number and password fields"
            title="Win804 Game login screen"
            width={964}
            height={1518}
            priority
          />
          <div>
            <h2 className="mb-5 text-3xl font-bold text-accent">
              How to log in to Win804 Game
            </h2>
            <ol className="list-decimal space-y-3 pl-6 text-gray-300">
              {LOGIN_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="win804-panel mx-auto max-w-4xl rounded-xl p-8">
          <h2 className="mb-5 text-3xl font-bold text-accent">
            Fix Win804 Game login, OTP and password errors
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-300">
            <li>Wrong +92 number format or an old SIM that no longer receives SMS</li>
            <li>Expired OTP, or too many OTP requests in a short window</li>
            <li>Outdated APK that fails to reach the login server</li>
            <li>VPN or unstable data that interrupts the session</li>
            <li>Password copied with a trailing space</li>
            <li>Trying to log in on a cloned installer</li>
          </ul>
          <p className="mt-6 text-gray-300">
            If the official app cannot recover the account, use Message Center
            after you regain access. Never share the login password, OTP or
            withdrawal password with a person who contacted you first.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[#124F30] p-6">
            <h2 className="mb-4 text-2xl font-bold text-[#FFD54A]">
              After a successful Win804 Game login
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              <li>Read any platform notice before you deposit</li>
              <li>Check Message Center for wallet or security alerts</li>
              <li>
                Fund only through the in-app flow in the{" "}
                <Link
                  href="/deposit-money-in-win804-game"
                  className="text-accent hover:underline"
                >
                  deposit guide
                </Link>
              </li>
              <li>
                Review cash-out binding in the{" "}
                <Link
                  href="/withdraw-money-from-win804-game"
                  className="text-accent hover:underline"
                >
                  withdrawal guide
                </Link>
              </li>
            </ul>
          </div>
          <div className="rounded-xl bg-[#124F30] p-6">
            <h2 className="mb-4 text-2xl font-bold text-[#FFD54A]">
              Login pages and fake support
            </h2>
            <p className="text-gray-300">
              A page that asks for your Win804 Game password outside the APK is
              not a normal login. Compare domains and installers with the{" "}
              <Link
                href="/blog/win804-game-fake-links-cloned-apks"
                className="text-accent hover:underline"
              >
                fake links and cloned APK guide
              </Link>
              , and keep account-safety habits from{" "}
              <Link
                href="/blog/is-win804-game-safe-pakistan"
                className="text-accent hover:underline"
              >
                Is Win804 Game safe in Pakistan?
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold text-accent">
            Win804 Game login questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="rounded-xl bg-[#124F30] p-5">
                <h3 className="mb-2 text-lg font-semibold text-white">{item.q}</h3>
                <p className="text-gray-300">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-300">
            Need the longer account article? Open the{" "}
            <Link
              href="/blog/win804-game-registration-login-guide"
              className="text-accent hover:underline"
            >
              registration and login guide
            </Link>
            .
          </p>
          <div className="mt-8">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="win804-download-btn text-sm"
            >
              Download Win804 Game APK
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
