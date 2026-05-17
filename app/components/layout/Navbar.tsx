"use client";

import Link from "next/link";
import BrightButton from "../ui/Buttons/BrightButton";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl text-dark-gray font-bold">
          StickerMe
        </Link>

        <div className="flex gap-6 text-sm text-[16px] ">
          <Link href="/" className="nav-link">
            Home
          </Link>

          <Link href="/create" className="nav-link">
            Create
          </Link>

          <Link href="/pricing" className="nav-link">
            Pricing
          </Link>

          <Link href="/about" className="nav-link">
            About
          </Link>
        </div>

        <div className="flex gap-2">
           <div>
             <BrightButton text="Sign Up" onClick={() => {}} classname="rounded-full w-auto bg-gradient-to-b from-secondary to-primary px-4 py-2 text-sm font-medium text-white cursor-pointer hover:opacity-90 drop-shadow-md" />
           </div>
           <div>
             <BrightButton text="Sign In" onClick={() => {}} classname="rounded-full w-auto bg-white px-4 py-2 text-sm border-1 border-primary border-gray-300 font-medium text-gray-700 hover:bg-gray-100 cursor-pointer drop-shadow-md" />
           </div>
        </div>
      </div>
    </nav>
  );
}
