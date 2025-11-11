"use client";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import MobileSidebar from "./MobileSidebar";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center px-4 sm:px-8 py-3 sm:py-4.5 border-b border-gray-200 bg-white">
      <Link
        href="/"
        className="text-lg sm:text-2xl font-bold text-blue-900 tracking-wide"
      >
        PenDing
      </Link>

      <div className="hidden sm:flex items-center gap-4 sm:gap-6">
        <Link
          href="/createEvent"
          className="text-sm sm:text-base text-gray-800 hover:text-blue-800 font-semibold transition-colors duration-300"
        >
          Form
        </Link>
        <Link
          href="/dashboard"
          className="text-sm sm:text-base text-gray-800 hover:text-blue-800 font-semibold transition-colors duration-300"
        >
          Dashboard
        </Link>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <Link
            href="/sign-in"
            className="text-sm sm:text-base text-gray-800 hover:text-blue-800 font-semibold transition-colors duration-300"
          >
            Login
          </Link>
        </SignedOut>
      </div>

      <div className="sm:hidden">
        <MobileSidebar />
      </div>
    </nav>
  );
}
