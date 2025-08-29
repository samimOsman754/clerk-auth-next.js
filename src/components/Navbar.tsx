"use client";

import React from "react";
import Link from "next/link";
import { SignInButton, UserButton, SignedIn, SignedOut, useUser, SignUpButton } from "@clerk/nextjs";

const Navbar = () => {
  const {user} = useUser();
  const role = user?.publicMetadata.role;
  console.log(role);
  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link href="/">
              <span className="font-bold text-xl text-blue-600">MyApp</span>
            </Link>
          </div>
          <div className="hidden md:flex space-x-4">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </div>


          {/* User Navigation */}
          <div className="hidden md:flex space-x-4 text-black">
            <SignedOut>
              <span className="text-gray-700 px-4 py-2 hover:bg-blue-600 hover:text-white cursor-pointer rounded-md border">
                <SignInButton />
              </span>
              <span className="text-white bg-blue-600 px-4 py-2 hover:bg-blue-800 cursor-pointer rounded-md">
                <SignUpButton />
              </span>
            </SignedOut>

            <SignedIn>
              <UserButton />
              <Link href="/user-profile" className="text-gray-700 hover:text-blue-600">
                Profile
              </Link>
            </SignedIn>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
