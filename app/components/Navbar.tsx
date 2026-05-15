"use client";

import Link from "next/link";
import BrightButton from "./Buttons/BrightButton";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          StickerMe
        </Link>

        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link href="/create" className="hover:text-blue-600">
            Create
          </Link>

          <Link href="/pricing" className="hover:text-blue-600">
            Pricing
          </Link>

          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>
        </div>

        <div className="flex gap-2">
           <div>
             <BrightButton text="Sign Up" onClick={() => {}} classname="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" />
           </div>
           <div>
             <BrightButton text="Sign Up" onClick={() => {}} classname="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" />
           </div>
        </div>
      </div>
    </nav>
  );
}
