import { Metadata } from 'next';
import Link from 'next/link';
import { DOWNLOAD_URL } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

export const metadata: Metadata = {
  title: 'Download Win804 Game APK V4.12 Free for Android Pakistan 2026',
  description: 'Get the official Win804 Game APK for Android in Pakistan. Compact ~48MB file, JazzCash & EasyPaisa wallet support, slots, cards and live lobby. Version V4.12.',
  keywords: [
    'Download Win804 Game',
    'Win804 Game APK download',
    'Win804 Game Android',
    'Win804 Game pakistan apk',
    'Free earning game APK',
    'Win804 Game latest version',
    'Win804 Game V4.12'
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://win804-game.com.pk/download-win804-game",
  },
  openGraph: {
    title: 'Download Win804 Game APK V4.12 for Android Pakistan',
    description: 'Official Win804 Game APK download. Slots, cards, fishing and wallet play with JazzCash & EasyPaisa. 800K+ installs.',
    url: "https://win804-game.com.pk/download-win804-game",
    siteName: "Win804 Game",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://win804-game.com.pk/win804-game-header-logo.webp",
        width: 350,
        height: 350,
        alt: "Download Win804 Game APK",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Download Win804 Game APK V4.12 for Android Pakistan',
    description: 'Official Win804 Game APK download. Slots, cards, fishing and wallet play with JazzCash & EasyPaisa.',
    images: ["https://win804-game.com.pk/win804-game-header-logo.webp"],
  },
};

export default function DownloadPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Win804 Game",
    "operatingSystem": "Android 6.0+",
    "applicationCategory": "GameApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "PKR",
      "availability": "https://schema.org/InStock"
    },
    "downloadUrl": DOWNLOAD_URL,
    "softwareVersion": "V4.12",
    "fileSize": "~48MB",
    "datePublished": "2026-07-01",
    "description": "Official Win804 Game APK for Android in Pakistan. Compact install with JazzCash and EasyPaisa wallet support, slots, cards and live lobby games.",
    "screenshot": [
      "https://win804-game.com.pk/win804-game-register.webp",
      "https://win804-game.com.pk/win804-game-platform-notice.webp",
      "https://win804-game.com.pk/win804-game-login.webp",
      "https://win804-game.com.pk/win804-game-online-deposit.webp",
      "https://win804-game.com.pk/win804-game-lucky-wheel.webp"
    ],
    "image": "https://win804-game.com.pk/win804-game-header-logo.webp",
    "author": {
      "@type": "Organization",
      "name": "Win804 Game",
      "url": "https://win804-game.com.pk"
    },
    "inLanguage": ["en", "ur"],
    "countriesSupported": "PK"
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://win804-game.com.pk" },
              { "@type": "ListItem", "position": 2, "name": "Download Win804 Game", "item": "https://win804-game.com.pk/download-win804-game" }
            ]
          })
        }}
      />
      
      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Official </span>
            <span className="text-[#FFD54A]">Win804 Game APK</span>
            <span className="text-white"> Download</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Android Pakistan · Version V4.12
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">Win804 Game</Link> packs slots, card tables, fishing rooms and live-style titles into one lightweight Android APK built for Pakistani wallet users. Use the button below to grab the current official file from win804-game.com.pk instead of random renamed copies floating on APK sites.
          </p>
        </div>

        <div className="flex justify-center my-12">
          <a 
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="win804-download-btn text-xl px-10 py-5"
          >
            <span>Download Now</span>
            <span className="download-icon" aria-hidden="true">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </span>
          </a>
        </div>

        <div className="flex justify-center mb-8">
          <span className="bg-[#124F30] text-[#4ade80] px-6 py-2 rounded-full text-sm font-semibold">
            ⚡ Fast APK Download
          </span>
        </div>

        <PhoneScreenshot
          src="/win804-game-register.webp"
          alt="Win804 Game home lobby after installing the Android APK in Pakistan"
          title="Win804 Game home lobby after APK installation"
          width={798}
          height={1410}
          priority
          className="mb-12"
        />
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD54A] text-center">APK File Snapshot</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-emerald-900/60 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="bg-[#124F30]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">App Name</td>
                  <td className="py-4 px-6 text-left text-white">Win804 Game</td>
                </tr>
                <tr className="bg-[#0B3D24]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Version</td>
                  <td className="py-4 px-6 text-left text-white">V4.12</td>
                </tr>
                <tr className="bg-[#124F30]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Size</td>
                  <td className="py-4 px-6 text-left text-white">~48MB</td>
                </tr>
                <tr className="bg-[#0B3D24]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Required OS</td>
                  <td className="py-4 px-6 text-left text-white">Android 6.0+</td>
                </tr>
                <tr className="bg-[#124F30]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Update</td>
                  <td className="py-4 px-6 text-left text-white">December 2026</td>
                </tr>
                <tr className="bg-[#0B3D24]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Price</td>
                  <td className="py-4 px-6 text-left text-white">Free (0 PKR)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <a 
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="win804-download-btn text-lg"
          >
            <span>Download Now</span>
            <span className="download-icon" aria-hidden="true">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD54A] text-center">
            Install Win804 Game on Android in Four Steps
          </h2>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-[#124F30] rounded-lg p-6 border-l-4 border-[#FFD54A]">
              <h3 className="text-xl font-bold text-[#FFD54A] mb-3">Step 1: Save the Official APK</h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Download Now on this page and wait until the Win804 Game package finishes saving. Stick to win804-game.com.pk so you avoid clone files with similar names on third-party APK folders.
              </p>
            </div>

            <div className="bg-[#124F30] rounded-lg p-6 border-l-4 border-[#4ade80]">
              <h3 className="text-xl font-bold text-[#4ade80] mb-3">Step 2: Allow Browser Installs</h3>
              <p className="text-gray-300 leading-relaxed">
                If Android blocks the file, open Settings → Apps → Special app access → Install unknown apps and enable your browser. This one-time permission is normal for APK files outside the Play Store.
              </p>
            </div>

            <div className="bg-[#124F30] rounded-lg p-6 border-l-4 border-[#60a5fa]">
              <h3 className="text-xl font-bold text-[#60a5fa] mb-3">Step 3: Run the Installer</h3>
              <p className="text-gray-300 leading-relaxed">
                Open the downloaded APK from your notification shade or Downloads folder, then confirm Install. The compact package usually completes within a minute on mid-range phones common in Pakistan.
              </p>
            </div>

            <div className="bg-[#124F30] rounded-lg p-6 border-l-4 border-[#E31C23]">
              <h3 className="text-xl font-bold text-[#E31C23] mb-3">Step 4: Register and Explore the Lobby</h3>
              <p className="text-gray-300 leading-relaxed">
                Launch Win804 Game, verify your mobile number, and browse Home, Promo and Wallet tabs. Start with lower stakes until you understand table speed, then fund your wallet through JazzCash or EasyPaisa when you are ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD54A] text-center">
          What You Get After Install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Real Wallet Balance</h3>
            <p className="text-gray-300">Play with a live PKR balance that can rise or fall depending on your sessions and bonus use.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Full Game Lobby</h3>
            <p className="text-gray-300">Cards, slots, fishing, live-style rooms and mini games sit inside one APK instead of separate installs.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Local Wallet Cash-Out</h3>
            <p className="text-gray-300">Withdraw through JazzCash and EasyPaisa paths many Pakistani players already use daily.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Promo & Rebate Hub</h3>
            <p className="text-gray-300">Member-day boosts, recharge rebates and invite rewards appear inside the Promo tab.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Account Safety Tools</h3>
            <p className="text-gray-300">Security center options and withdrawal binding help protect your wallet before larger deposits.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFD54A]">Light Daily Use</h3>
            <p className="text-gray-300">The small package and clear menus suit short sessions on everyday Android phones.</p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#FFD54A]">
            Android requirements for the Win804 Game APK
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Android 6.0 or newer, with about 100MB free after install and cache</li>
            <li>Stable 4G, 5G or Wi-Fi for the first lobby load</li>
            <li>Permission to install from the browser you used for the download</li>
            <li>Enough battery to finish the install without the phone sleeping mid-way</li>
          </ul>
          <p className="text-gray-300 mt-6">
            Prefer a bigger screen later? Use the same official file with the{" "}
            <Link href="/win804-game-for-pc" className="text-accent hover:underline">
              Win804 Game PC emulator guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFD54A] text-center">
          If the Win804 Game APK will not install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#124F30] rounded-lg p-6">
            <h3 className="text-xl font-bold text-[#FFD54A] mb-3">Install blocked</h3>
            <p className="text-gray-300">
              Open the browser settings Android names for unknown apps, allow that
              browser once, then retry. Remove the permission after Win804 Game
              opens.
            </p>
          </div>
          <div className="bg-[#124F30] rounded-lg p-6">
            <h3 className="text-xl font-bold text-[#FFD54A] mb-3">Parse or package error</h3>
            <p className="text-gray-300">
              Delete the partial file, download again from this page, and avoid
              renamed copies from chat groups. A truncated APK often fails with a
              parse error.
            </p>
          </div>
          <div className="bg-[#124F30] rounded-lg p-6">
            <h3 className="text-xl font-bold text-[#FFD54A] mb-3">App not opening</h3>
            <p className="text-gray-300">
              Restart the phone, confirm Android version, and reinstall the
              current V4.12 file. Old leftover packages with similar names can
              conflict.
            </p>
          </div>
          <div className="bg-[#124F30] rounded-lg p-6">
            <h3 className="text-xl font-bold text-[#FFD54A] mb-3">Storage warning</h3>
            <p className="text-gray-300">
              Clear unused downloads and cache first. Win804 Game needs free
              space for the APK, install and later lobby assets.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#FFD54A]">
            After you install Win804 Game
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Create the account on the{" "}
            <Link href="/win804-game-register" className="text-accent hover:underline">
              Win804 Game register page
            </Link>
            , confirm you can return through the{" "}
            <Link href="/win804-game-login" className="text-accent hover:underline">
              login page
            </Link>
            , then fund the wallet only when you are ready. Keep clone checks
            from{" "}
            <Link href="/blog/win804-game-fake-links-cloned-apks" className="text-accent hover:underline">
              fake Win804 Game links and cloned APKs
            </Link>
            .
          </p>
          <p className="text-gray-300 leading-relaxed">
            This download page is the install walkthrough. The homepage covers
            the full Win804 Game lobby, bonuses and safety overview.
          </p>
        </div>
      </section>

      <section className="pt-6 pb-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <Link href="/" className="text-accent hover:underline font-medium transition-colors">
          ← Back to Win804 Game home
        </Link>
      </section>
    </article>
  );
}
