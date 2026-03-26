import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar/page";
import Link from "next/link";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "USA Plumbing - Top-Rated Plumbing & Water Heater Services Near You",
  description: "USA Plumbing offers fast, reliable, and professional plumbing services. Expert water heater repair, drain cleaning, pipe repair, and emergency plumbing services you can trust.",
  keywords: [
    "plumbing services near me",
    "water heater repair",
    "emergency plumber",
    "local plumber",
    "pipe repair services",
    "drain cleaning",
    "best plumbing company",
    "professional plumbing services",
    "residential plumbing",
    "commercial plumbing"
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable}  h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <nav>
          <Navbar></Navbar>
        </nav>
        <main>
          {children}
        </main>
        <footer className="bg-neutral text-neutral-content px-6 md:px-16 py-10">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

            {/* LEFT: LOGO + COPYRIGHT */}
            <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">

              <div className="flex items-center gap-2">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M22.672 15.226l-2.432.811..." />
                </svg>
                <h2 className="text-xl font-bold">USA Plumbing</h2>
              </div>

              <p className="text-sm text-gray-400">
                Reliable Plumbing Services You Can Trust
              </p>

              <p className="text-xs text-gray-500">
                © {new Date().getFullYear()} All rights reserved
              </p>
            </div>

            {/* MIDDLE: QUICK LINKS */}
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link href="/" className="hover:text-blue-400 transition">Home</Link>
                <a href="/memberShip" className="hover:text-blue-400 transition">Membership</a>
                <a href="/Privacy_policy" className="hover:text-blue-400 transition">Privacy Policy</a>
              </div>
            </div>

            {/* RIGHT: SOCIAL + CONTACT */}
            <div className="flex flex-col items-center md:items-end gap-4">

              <h3 className="font-semibold text-lg">Follow Us</h3>


              {/* CONTACT */}
              <div className="text-sm text-gray-400 text-center md:text-right">
                <p>📞 NC: (910) 880-5473</p>
                <p>📞 SC: (843) 241-8054</p>
              </div>

            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs text-gray-500">
            Designed & Developed with ❤️ for USA Plumbing
          </div>

        </footer>
      </body>
    </html>
  );
}
