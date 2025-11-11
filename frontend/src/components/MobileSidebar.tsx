"use client";
import { useState } from "react";
import { SignedIn, SignedOut, useUser } from "@clerk/nextjs";
import { UserProfile } from "./dashboard/UserProfile";
import Link from "next/link";
import {
  PanelLeftClose,
  PanelRightClose,
  LogIn,
  FileText,
  LayoutDashboard,
} from "lucide-react";

export default function MobileSidebar() {
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="text-gray-800 hover:text-blue-800 font-semibold transition-colors duration-300">
      <button
        className="flex justify-center items-center"
        onClick={() => setIsOpen(true)}
      >
        <PanelLeftClose className="w-6 h-6" />
      </button>

      {/* close when clicked outside menu  */}
      {isOpen && (
        <div className="fixed inset-0" onClick={() => setIsOpen(false)} />
      )}

      <div
        className={`fixed top-0 right-0 h-screen max-w-min min-h-screen bg-white border border-gray-200 z-10 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end items-center p-4">
          <button
            className="flex justify-center items-center"
            onClick={() => setIsOpen(false)}
          >
            <PanelRightClose className="w-6 h-6" />
          </button>
        </div>

        <ul className="flex flex-col gap-8 pl-4 pr-20 text-md font-medium text-gray-800">
          <SignedOut>
            <li>
              <Link
                href="/sign-in"
                className="flex items-center gap-2 hover:text-blue-800"
                onClick={() => setIsOpen(false)}
              >
                <LogIn className="w-5 h-5" />
                Login
              </Link>
            </li>
          </SignedOut>

          <li>
            <Link
              href="/createEvent"
              className="flex items-center gap-2 hover:text-blue-800"
              onClick={() => setIsOpen(false)}
            >
              <FileText className="w-5 h-5" />
              Form
            </Link>
          </li>

          <li>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 hover:text-blue-800"
              onClick={() => setIsOpen(false)}
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </Link>
          </li>
        </ul>

        <div className="mt-auto">
          {/* Sadman's UserProfile design */}
          <SignedIn>
            <UserProfile user={user} />
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
