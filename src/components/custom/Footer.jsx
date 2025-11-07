"use client";

import { Facebook, Instagram, Music } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b1220] text-white py-10 flex flex-col items-center space-y-6">
      {/* Social Icons */}
      <div className="flex space-x-4">
        {[
          { icon: <Facebook size={18} />, href: "#" },
          { icon: <Instagram size={18} />, href: "#" },
          { icon: <Music size={18} />, href: "#" },
        ].map((item, i) => (
          <a
            key={i}
            href={item.href}
            className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-md hover:border-yellow-400 transition"
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Logo + Name */}
      <div className="flex items-center space-x-2">
        {/* Replace with your logo */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-yellow-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4l2 4h-4l2-4zm0 16l-2-4h4l-2 4zM4 12l4-2v4l-4-2zm16 0l-4 2v-4l4 2z"
          />
        </svg>
        <span className="font-semibold text-lg text-white">
          <span className="text-yellow-400">Maurice</span>
        </span>
      </div>

      {/* Copyright */}
      <p className="text-gray-400 text-sm text-center">
        © 2025 Maurice. All rights reserved.
      </p>
    </footer>
  );
}
