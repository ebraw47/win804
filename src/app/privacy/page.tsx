import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Win804 Game Privacy Policy for win804-game.com.pk",
  description:
    "How win804-game.com.pk handles contact-form details, cookies, analytics and outbound download links. This guide site does not process Win804 Game wallet payments.",
  alternates: {
    canonical: "https://win804-game.com.pk/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Win804 Game Privacy Policy",
    description:
      "Privacy practices for the Win804 Game guide website, including contact messages, cookies and third-party download links.",
    url: "https://win804-game.com.pk/privacy",
    siteName: "Win804 Game",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
              Win804 Game Privacy Policy
            </h1>
            <p className="text-lg text-gray-400">Last updated: 25 December 2026</p>
          </div>

          <div className="rounded-2xl bg-secondary p-8 shadow-xl md:p-12">
            <div className="mb-8 rounded-r-lg border-l-4 border-accent bg-[#124F30] p-6">
              <h2 className="mb-4 text-2xl font-bold text-white">
                What this policy covers
              </h2>
              <p className="mb-4 text-gray-300">
                This policy applies to{" "}
                <Link href="/" className="font-semibold text-accent hover:underline">
                  win804-game.com.pk
                </Link>
                , an informational guide about Win804 Game for readers in
                Pakistan. It explains what the website itself may receive when
                you browse, contact us, or follow a download button.
              </p>
              <p className="text-gray-300">
                The Win804 Game Android app, JazzCash, EasyPaisa and any in-app
                wallet are separate services. Those operators publish their own
                privacy terms. This website does not hold your game balance,
                OTP, withdrawal password or wallet PIN.
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Information the website may receive
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <ul className="list-disc space-y-2 pl-6 text-gray-300">
                <li>
                  Contact details you type into the form on the{" "}
                  <Link href="/contact-us" className="text-accent hover:underline">
                    contact page
                  </Link>
                  , such as name, email, subject and message
                </li>
                <li>
                  Basic technical logs created by hosting, such as IP address,
                  browser type, requested URL and time of visit
                </li>
                <li>
                  Cookie or analytics data if a measurement tool is enabled on
                  the site
                </li>
                <li>
                  The fact that you followed an outbound download link. The
                  destination site then applies its own policy
                </li>
              </ul>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              How this guide uses that information
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <ul className="list-disc space-y-2 pl-6 text-gray-300">
                <li>To reply to a message you sent through the contact form</li>
                <li>To keep the website available, secure and free of abuse</li>
                <li>To understand which guides are useful, in aggregate</li>
                <li>To meet a legal request if one is validly made</li>
              </ul>
              <p className="mt-4 text-gray-300">
                We do not use this website to process Win804 Game deposits,
                withdrawals or KYC documents. Do not send wallet PINs, OTPs or
                CNIC photos through the contact form.
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Cookies, analytics and outbound links
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <p className="mb-4 text-gray-300">
                The site may use cookies or similar storage that the browser
                needs for basic operation, plus optional analytics if a
                measurement ID is configured. You can block cookies in the
                browser; some convenience features may then work less smoothly.
              </p>
              <p className="text-gray-300">
                Download buttons can open a third-party URL. Review that
                destination before installing an APK, and compare it with the
                checks in{" "}
                <Link
                  href="/blog/win804-game-fake-links-cloned-apks"
                  className="text-accent hover:underline"
                >
                  fake Win804 Game links and cloned APKs
                </Link>
                .
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Sharing and retention
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <p className="text-gray-300">
                Hosting, email and analytics providers may process technical
                data needed to run the website. We do not sell contact-form
                messages. We keep a message only as long as needed to answer it
                and to protect the site from repeated abuse.
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Your choices
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <p className="text-gray-300">
                You can ask what contact-form details we still hold, request a
                correction, or ask us to delete a message you sent. Email{" "}
                <a
                  href="mailto:support@win804-game.com.pk"
                  className="text-accent hover:underline"
                >
                  support@win804-game.com.pk
                </a>{" "}
                or use the contact page. Account deletion inside the Win804 Game
                app must be requested through that app’s own support channel.
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Age limit
            </h2>
            <div className="mb-6 rounded-xl border-l-4 border-red-500 bg-red-900/20 p-6">
              <p className="text-gray-300">
                This guide and the real-money features it describes are for
                adults 18+. We do not knowingly collect personal information
                from children through this website.
              </p>
            </div>

            <h2 className="mb-4 mt-10 text-3xl font-bold text-white">
              Changes
            </h2>
            <div className="mb-6 rounded-xl bg-[#124F30] p-6">
              <p className="text-gray-300">
                If this policy changes, we will update the date at the top of
                the page. Related legal notes also appear on the{" "}
                <Link href="/disclaimer" className="text-accent hover:underline">
                  Win804 Game disclaimer
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
