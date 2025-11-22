"use client";

import { useEnquiry } from "@/context/EnquiryContext";
import Link from "next/link";

export default function Header() {
  const { enquiryList } = useEnquiry();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Nav */}
          <div className="flex items-center space-x-8">
            {/* Logo Placeholder */}
            <div className="w-16 h-12 bg-gray-100 rounded flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/about"
                className="text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                About
              </Link>
              <Link
                href="/support"
                className="text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                Support
              </Link>
              <Link
                href="/blog"
                className="text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                Blog
              </Link>
            </nav>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-6">
            <Link
              href="/contact"
              className="text-gray-700 hover:text-gray-900 text-sm font-medium hidden md:block"
            >
              Contact
            </Link>

            {/* Enquiry List Button */}
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span className="text-gray-700 text-sm font-medium">Enquiry List</span>
              {enquiryList.length > 0 && (
                <span className="text-pink-500 font-medium">({enquiryList.length})</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
