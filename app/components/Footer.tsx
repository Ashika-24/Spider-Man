import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white">🌿</span>
              </div>
              <div>
                <h3 className="text-xl">The Garden Hour</h3>
                <p className="text-xs text-neutral-400">Where Nature Meets Gaming</p>
              </div>
            </div>
            <p className="text-neutral-400 text-sm">
              A premium pay-per-hour café and gaming destination in Bangalore.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-neutral-400 hover:text-green-400 transition-colors">Home</Link></li>
              <li><Link to="/garden-cafe" className="text-neutral-400 hover:text-green-400 transition-colors">Garden Café</Link></li>
              <li><Link to="/gaming-arena" className="text-neutral-400 hover:text-green-400 transition-colors">Gaming Arena</Link></li>
              <li><Link to="/booking" className="text-neutral-400 hover:text-green-400 transition-colors">Booking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-neutral-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Whitefield, Bangalore</span>
              </li>
              <li className="flex items-center gap-2 text-neutral-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+918012345678" className="hover:text-green-400">+91 80123 45678</a>
              </li>
              <li className="flex items-center gap-2 text-neutral-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:info@thegardenhour.com" className="hover:text-green-400">info@thegardenhour.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Opening Hours</h4>
            <p className="text-neutral-400 text-sm mb-4">
              11:00 AM - 1:00 AM<br />
              All Days
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-sm text-neutral-400">
          <p>&copy; 2026 The Garden Hour. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
