import Link from "next/link";
import { SendHorizontal, Globe, Share2, Camera, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-6 mt-24">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-gray-800">
        {/* Column 1: Exclusive & Subscribe */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-wider">Exclusive</h3>
          <p className="text-lg font-medium">Subscribe</p>
          <p className="text-sm text-gray-300">Get 10% off your first order</p>
          <div className="flex items-center border border-white rounded px-3 py-2 max-w-[220px]">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-sm outline-none w-full text-white placeholder:text-gray-400"
            />
            <SendHorizontal className="w-5 h-5 text-white cursor-pointer shrink-0 ml-2" />
          </div>
        </div>

        {/* Column 2: Support */}
        <div className="space-y-3 text-sm text-gray-300">
          <h4 className="text-lg font-medium text-white mb-4">Support</h4>
          <p className="leading-relaxed">
            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
          </p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        {/* Column 3: Account */}
        <div className="space-y-3 text-sm text-gray-300 flex flex-col">
          <h4 className="text-lg font-medium text-white mb-4">Account</h4>
          <Link href="/account" className="hover:text-white transition w-fit">
            My Account
          </Link>
          <Link href="/login" className="hover:text-white transition w-fit">
            Login / Register
          </Link>
          <Link href="/cart" className="hover:text-white transition w-fit">
            Cart
          </Link>
          <Link href="/wishlist" className="hover:text-white transition w-fit">
            Wishlist
          </Link>
          <Link href="/products" className="hover:text-white transition w-fit">
            Shop
          </Link>
        </div>

        {/* Column 4: Quick Link */}
        <div className="space-y-3 text-sm text-gray-300 flex flex-col">
          <h4 className="text-lg font-medium text-white mb-4">Quick Link</h4>
          <Link href="#" className="hover:text-white transition w-fit">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-white transition w-fit">
            Terms Of Use
          </Link>
          <Link href="#" className="hover:text-white transition w-fit">
            FAQ
          </Link>
          <Link href="/contact" className="hover:text-white transition w-fit">
            Contact
          </Link>
        </div>

        {/* Column 5: Download App & Socials */}
        <div className="space-y-3">
          <h4 className="text-lg font-medium text-white mb-4">Download App</h4>
          <p className="text-xs text-gray-400">
            Save $3 with App New User Only
          </p>
          <div className="flex items-center gap-3 pt-1">
            <img
              src="/images/footer/qr-code.png"
              alt="QR Code"
              className="w-20 h-20 object-contain bg-white p-1 rounded shrink-0"
            />
            <div className="flex flex-col gap-2">
              <img
                src="/images/footer/google-play.png"
                alt="Google Play"
                className="h-9 w-28 object-contain rounded overflow-hidden"
              />
              <img
                src="/images/footer/app-store.png"
                alt="App Store"
                className="h-9 w-28 object-contain rounded overflow-hidden"
              />
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 pt-4 text-white">
            <Link
              href="#"
              aria-label="Facebook"
              className="hover:text-gray-300 transition"
            >
              <Globe className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="hover:text-gray-300 transition"
            >
              <Share2 className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="hover:text-gray-300 transition"
            >
              <Camera className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="hover:text-gray-300 transition"
            >
              <Briefcase className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm pt-5">
        © Copyright Rimel 2022. All right reserved
      </p>
    </footer>
  );
}
