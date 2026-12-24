import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL, REGISTER_STEPS } from "@/content/home";

export const metadata: Metadata = {
  title: "Win804 Game Register: Create an Account in Pakistan 2026",
  description:
    "Register a Win804 Game account with a Pakistani mobile number. Follow OTP, password, referral-code and first-login security steps before you deposit.",
  alternates: {
    canonical: "https://win804-game.com.pk/win804-game-register",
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
    title: "Win804 Game Register Guide for Pakistan",
    description:
      "Create a Win804 Game account with +92 phone verification, a unique password and an optional referral code.",
    url: "https://win804-game.com.pk/win804-game-register",
    siteName: "Win804 Game",
    type: "website",
    images: [
      {
        url: "https://win804-game.com.pk/win804-game-register.webp",
        width: 964,
        height: 1518,
        alt: "Win804 Game registration screen for Pakistani mobile numbers",
      },
    ],
  },
};

const FAQS = [
  {
    q: "Can I register Win804 Game without a Pakistani number?",
    a: "The usual signup path asks for a +92 mobile number that can receive SMS. Use a number you control, because OTP, recovery and later security checks depend on it.",
  },
  {
    q: "When should I enter a referral code?",
    a: "Enter a trusted referral code during registration. Many Win804 Game builds lock that field after the account is created.",
  },
  {
    q: "What if the OTP never arrives?",
    a: "Confirm the country code, wait through the cooldown, check SMS filters, then switch between Wi-Fi and mobile data. Do not create a second account with the same number.",
  },
];

export default function RegisterPage() {
  return (
    <article className="min-h-screen bg-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to register a Win804 Game account in Pakistan",
            description:
              "Create a Win804 Game account with a Pakistani mobile number, OTP and optional referral code.",
            step: REGISTER_STEPS.map((text, index) => ({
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
            Win804 Game Register: Create Your Pakistan Account
          </h1>
          <p className="text-lg leading-8 text-gray-300">
            Registration is the first security step, not only a form. Install the
            current APK from the{" "}
            <Link
              href="/download-win804-game"
              className="font-semibold text-accent hover:underline"
            >
              Win804 Game download page
            </Link>
            , keep an active +92 number nearby, and finish OTP checks before you
            open the wallet.
          </p>
        </div>
      </section>

      <section className="px-4 pb-12 md:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-3xl font-bold text-accent">
              What you need before Win804 Game signup
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-gray-300">
              <li>The current Win804 Game APK from a source you can identify</li>
              <li>An active Pakistani mobile number that receives SMS</li>
              <li>A unique password that is not used on JazzCash or EasyPaisa</li>
              <li>A referral code only if a trusted person shared it</li>
              <li>A stable connection so the OTP request does not time out</li>
            </ul>
          </div>
          <PhoneScreenshot
            src="/win804-game-register.webp"
            alt="Win804 Game registration screen for Pakistani mobile numbers"
            title="Win804 Game registration screen"
            width={964}
            height={1518}
            priority
          />
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="win804-panel mx-auto max-w-4xl rounded-xl p-8">
          <h2 className="mb-6 text-3xl font-bold text-accent">
            How to register on Win804 Game
          </h2>
          <ol className="list-decimal space-y-3 pl-6 text-gray-300">
            {REGISTER_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 text-gray-300">
            After the success screen, open profile and security settings before
            the first deposit. A separate withdrawal password, if the app offers
            one, should be different from the login password.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[#124F30] p-6">
            <h2 className="mb-4 text-2xl font-bold text-[#FFD54A]">
              Referral code and OTP mistakes
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              <li>Skipping the referral field, then trying to add a code later</li>
              <li>Typing the number without +92 or with a missing digit</li>
              <li>Requesting OTP repeatedly and triggering a cooldown</li>
              <li>Using a recycled number that still belongs to someone else</li>
              <li>Registering from a cloned APK that copies the Win804 Game name</li>
            </ul>
          </div>
          <div className="rounded-xl bg-[#124F30] p-6">
            <h2 className="mb-4 text-2xl font-bold text-[#FFD54A]">
              First actions after registration
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              <li>
                Confirm login works, then read the{" "}
                <Link href="/win804-game-login" className="text-accent hover:underline">
                  Win804 Game login guide
                </Link>
              </li>
              <li>Review Message Center and unknown-device alerts</li>
              <li>Bind wallet details only after you understand name matching</li>
              <li>
                Start with the{" "}
                <Link
                  href="/deposit-money-in-win804-game"
                  className="text-accent hover:underline"
                >
                  deposit guide
                </Link>{" "}
                when you choose to fund the account
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold text-accent">
            Win804 Game registration questions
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
            For OTP recovery, password resets and longer account security notes,
            read the{" "}
            <Link
              href="/blog/win804-game-registration-login-guide"
              className="text-accent hover:underline"
            >
              Win804 Game registration and login article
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
