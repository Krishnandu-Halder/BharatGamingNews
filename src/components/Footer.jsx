import React from "react";
import { Facebook, Twitter, Instagram, Youtube, Gamepad2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black via-purple-900 to-black text-white py-10 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Gamepad2 className="w-7 h-7 text-yellow-400" />
            <h2 className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              Bharat Gaming News
            </h2>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your ultimate hub for gaming news, trailers, reviews, and esports
            updates. Stay connected with the gaming world in India and beyond!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">News</li>
            <li className="hover:text-yellow-400 cursor-pointer">Reviews</li>
            <li className="hover:text-yellow-400 cursor-pointer">Esports</li>
            <li className="hover:text-yellow-400 cursor-pointer">Community</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">Resources</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer">About Us</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
            <li className="hover:text-yellow-400 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-yellow-400 cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-400">Follow Us</h3>
          <div className="flex gap-4">
            <Facebook className="w-6 h-6 cursor-pointer hover:text-blue-500 transition" />
            <Twitter className="w-6 h-6 cursor-pointer hover:text-sky-400 transition" />
            <Instagram className="w-6 h-6 cursor-pointer hover:text-pink-500 transition" />
            <Youtube className="w-6 h-6 cursor-pointer hover:text-red-500 transition" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Bharat Gaming News. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
