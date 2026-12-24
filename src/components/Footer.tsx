import Link from 'next/link';
import { DOWNLOAD_URL } from '@/content/home';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[#FFD54A]/20 bg-[#08301C] px-4 pb-2 pt-8 text-white md:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Column */}
          <div>
            <h2 className="text-xl font-bold text-accent mb-4">Win804 Game</h2>
            <p className="text-sm text-gray-300 mb-4">
              Win804 Game is a Pakistan-focused real cash gaming app with slots, cards, fishing and live-style rooms. Deposit and withdraw with JazzCash & EasyPaisa, plus online wallet options.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/download-win804-game" className="text-gray-300 hover:text-accent transition-colors">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/win804-game-register" className="text-gray-300 hover:text-accent transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/win804-game-login" className="text-gray-300 hover:text-accent transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/win804-game-for-pc" className="text-gray-300 hover:text-accent transition-colors">
                  PC Version
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-gray-300 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Resources</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/deposit-money-in-win804-game" className="text-gray-300 hover:text-accent transition-colors">
                  Deposit Guide
                </Link>
              </li>
              <li>
                <Link href="/withdraw-money-from-win804-game" className="text-gray-300 hover:text-accent transition-colors">
                  Withdraw Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/win804-game-registration-login-guide" className="text-gray-300 hover:text-accent transition-colors">
                  Account & Login
                </Link>
              </li>
              <li>
                <Link href="/blog/win804-game-jazzcash-easypaisa-guide" className="text-gray-300 hover:text-accent transition-colors">
                  JazzCash Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/win804-game-why-withdrawals-fail-delayed" className="text-gray-300 hover:text-accent transition-colors">
                  Withdrawal Delays
                </Link>
              </li>
              <li>
                <Link href="/blog/win804-game-fake-links-cloned-apks" className="text-gray-300 hover:text-accent transition-colors">
                  Fake APK Alerts
                </Link>
              </li>
              <li>
                <Link href="/blog/is-win804-game-safe-pakistan" className="text-gray-300 hover:text-accent transition-colors">
                  Safety Guide
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-accent transition-colors">
                  All Guides
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-gray-300 hover:text-accent transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="text-gray-300 hover:text-accent transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Download */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Download App</h2>
            <p className="text-sm text-gray-300 mb-4">
              Download Win804 Game for Android, claim first-deposit and lucky-wheel offers, and play with a real JazzCash or EasyPaisa wallet.
            </p>
            <a 
              href={DOWNLOAD_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Download Win804 Game app for Android"
              className="win804-download-btn text-sm"
            >
              <span>Download Now</span>
              <span className="download-icon" aria-hidden="true">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-emerald-900/60 mt-8 pt-4 pb-3 text-center text-sm text-gray-400">
          <p className="mb-0">© 2026 Win804 Game. All rights reserved. | <Link href="/" className="hover:text-accent">win804-game.com.pk</Link></p>
        </div>
      </div>
    </footer>
  );
} 