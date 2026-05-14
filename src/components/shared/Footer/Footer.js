import React from "react";
// Using universal icons that exist in almost every version of Lucide
import {
  Globe, // Replacement for social icons if they fail
  Info, // About us
  User, // Account
  Shield, // Policies
  Send, // Subscribe
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="p-10 bg-white text-black border-t border-gray-200 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
        {/* Follow Us Section */}
        <div>
          <h3 className="font-bold mb-4 text-black text-sm uppercase tracking-wider">
            Follow us
          </h3>
          <div className="flex gap-3">
            {/* If Facebook/Instagram still error, use Globe as a placeholder */}
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-500 transition-colors">
              <Globe size={16} />
            </div>
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-500 transition-colors">
              <Globe size={16} />
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div>
          <h3 className="font-bold mb-4 text-black text-sm uppercase tracking-wider flex items-center gap-2">
            <Info size={16} /> Quick Links
          </h3>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                Catalog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Account Section */}
        <div>
          <h3 className="font-bold mb-4 text-black text-sm uppercase tracking-wider flex items-center gap-2">
            <User size={16} /> Account
          </h3>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                My Account
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                Track My Order
              </a>
            </li>
          </ul>
        </div>

        {/* Policies Section */}
        <div>
          <h3 className="font-bold mb-4 text-black text-sm uppercase tracking-wider flex items-center gap-2">
            <Shield size={16} /> Policies
          </h3>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-600 transition-colors">
                Terms
              </a>
            </li>
          </ul>
        </div>

        {/* Subscribe Section */}
        <div>
          <h3 className="font-bold mb-4 text-black text-sm uppercase tracking-wider">
            Subscribe
          </h3>
          <div className="flex h-10 rounded-md border border-gray-300 overflow-hidden bg-white">
            <input
              type="email"
              placeholder="Email"
              className="px-3 text-xs w-full outline-none text-black"
            />
            <button className="bg-orange-500 text-white px-4 text-xs font-bold">
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-10 text-black text-xs font-medium text-center">
        © 2026 E.V. Brass Metal Works. All rights reserved.
      </p>
    </footer>
  );
}
