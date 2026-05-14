"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ShoppingCart,
  Menu,
  User,
  X,
  ChevronDown,
  Truck,
  Mic,
} from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currency, setCurrency] = useState("INR");

  return (
    <header className="bg-white text-gray-800 font-sans shadow-sm sticky top-0 z-50 ">
      {/* --- TOP BAR --- */}
      <div className="px-3 sm:px-4 py-2 flex items-center justify-between border-b border-gray-200">
        {/* LEFT: MENU BUTTON */}
        <div className="flex-1 lg:flex-none flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 lg:hidden hover:bg-gray-100 rounded-full transition-colors"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* LOGO */}
        {/* LOGO: Increased size for all breakpoints */}
        <div className="flex justify-center lg:justify-start lg:mr-6">
          <Link href="/" className="relative block">
            <div
              className="relative 
      w-52 h-16          
      sm:w-64 sm:h-20  
      md:w-60 md:h-18    
      lg:w-80 lg:h-24 
      transition-all duration-300"
            >
              <Image
                src="/logo.png"
                alt="Brand Logo"
                fill
                className="object-contain md:object-left"
                priority
                quality={100}
              />
            </div>
          </Link>
        </div>

        {/* SEARCH BAR (Tablet & Desktop) */}
        <div className="hidden md:flex flex-grow max-w-md lg:max-w-2xl mx-2 lg:mx-6 h-10 lg:h-11 rounded-md border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-orange-400 bg-white">
          <div className="relative border-r border-gray-200 bg-gray-50 group hidden sm:block">
            <select className="h-full bg-transparent pl-3 pr-7 lg:pl-4 lg:pr-8 text-[10px] lg:text-xs font-bold appearance-none cursor-pointer outline-none text-gray-600">
              <option value="all">All</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
            />
          </div>

          <div className="flex-grow flex items-center relative">
            <input
              type="text"
              className="w-full h-full px-3 lg:px-4 outline-none text-xs lg:text-sm"
              placeholder="Search..."
            />
            <button
              type="button"
              className="p-1.5 lg:p-2 text-gray-400 hover:text-orange-500"
            >
              <Mic size={18} />
            </button>
          </div>

          <button className="bg-orange-400 hover:bg-orange-500 p-2 text-white px-4 lg:px-6 transition-colors">
            <Search size={20} />
          </button>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex-1 lg:flex-none flex items-center justify-end gap-1 sm:gap-2 lg:gap-5">
          <div className="hidden lg:flex items-center gap-1 cursor-pointer group relative py-2 px-2 hover:bg-gray-50 rounded">
            <span className="text-xs font-bold">{currency}</span>
            <ChevronDown
              size={14}
              className="group-hover:rotate-180 transition-transform"
            />
            <div className="absolute top-full right-0 bg-white shadow-xl border border-gray-100 rounded-md py-2 hidden group-hover:block w-24 z-50 mt-1">
              <div
                onClick={() => setCurrency("INR")}
                className="px-4 py-2 hover:bg-orange-50 text-xs cursor-pointer"
              >
                INR (₹)
              </div>
              <div
                onClick={() => setCurrency("USD")}
                className="px-4 py-2 hover:bg-orange-50 text-xs cursor-pointer"
              >
                USD ($)
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1 hover:text-orange-600 cursor-pointer p-1">
            <User size={22} />
            <span className="hidden lg:inline text-xs font-bold whitespace-nowrap">
              Account
            </span>
          </div>

          <Link
            href="/cart"
            className="relative p-2 hover:bg-gray-50 rounded-full transition-colors"
          >
            <ShoppingCart size={24} className="text-gray-700" />
            <span className="absolute top-0 right-0 bg-orange-600 text-white rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold text-[9px] sm:text-[10px]">
              0
            </span>
          </Link>
        </div>
      </div>

      {/* --- MOBILE SEARCH --- */}
      <div className="md:hidden px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex h-11 rounded-md border border-gray-300 overflow-hidden bg-white shadow-sm">
          <div className="relative border-r border-gray-200 bg-gray-50 flex items-center">
            <select className="h-full bg-transparent pl-3 pr-7 text-[10px] uppercase font-bold appearance-none outline-none">
              <option value="all">All</option>
            </select>
            <ChevronDown
              size={12}
              className="absolute right-2 pointer-events-none"
            />
          </div>
          <input
            type="text"
            className="flex-grow px-3 outline-none text-sm"
            placeholder="Search products..."
          />
          <button
            type="button"
            className="px-2 text-gray-400 border-l border-gray-100"
          >
            <Mic size={18} />
          </button>
          <button className="bg-orange-400 p-2 text-white px-4">
            <Search size={20} />
          </button>
        </div>
      </div>

      {/* --- NAV LINKS --- */}
      <nav
        className={`${
          isMenuOpen ? "block" : "hidden"
        } lg:block bg-white lg:bg-gray-50 border-b border-gray-200`}
      >
        <div className="px-8 py-1 flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-8 text-sm font-medium">
          <Link
            href="/new"
            className="hover:text-orange-600 py-3 lg:py-2 w-full lg:w-auto border-b lg:border-none border-gray-100"
          >
            New Releases
          </Link>
          <Link
            href="/best-sellers"
            className="hover:text-orange-600 py-3 lg:py-2 w-full lg:w-auto border-b lg:border-none border-gray-100"
          >
            Best Sellers
          </Link>
          <Link
            href="/deals"
            className="hover:text-orange-600 py-3 lg:py-2 w-full lg:w-auto"
          >
            Today&apos;s Deals
          </Link>

          <div className="lg:hidden w-full flex flex-col gap-4 pb-6 pt-2 border-t mt-2">
            <Link
              href="/track-order"
              className="flex items-center gap-2 text-gray-700 py-2"
            >
              <Truck size={20} /> Track Your Order
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-md font-bold shadow-md"
            >
              <User size={20} /> Sign In
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
