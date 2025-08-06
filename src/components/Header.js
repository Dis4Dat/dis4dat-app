'use client'; // Required to manage state

import React, { useState } from 'react'; // Import useState
import Link from 'next/link';

export default function Header() {
  // State to manage the visibility of the location dropdown
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  // The 'activeTab' state is no longer needed and has been removed.

  return (
    <header className="w-full p-2 border-b bg-white">
      {/* Mobile Header (Two-Row) */}
      <div className="md:hidden">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center space-x-2">
            <Link href="/" className="text-xl font-bold text-green-800">dis4dat</Link>
            {/* This button toggles the dropdown */}
            <button onClick={() => setIsLocationOpen(!isLocationOpen)} className="text-sm">
              location <span className="text-sm font-medium text-gray-700">▼</span>
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/post" className="font-medium text-sm">post</Link>
            <Link href="/account" className="font-medium text-sm">acct</Link>
          </div>
        </div>
        <div>
          <input type="search" placeholder="search dis4dat..." className="w-full px-3 py-1.5 border rounded-md placeholder:text-gray-500" />
        </div>
        
        {/* The location panel now contains a simple list of links */}
        {isLocationOpen && (
          <div className="mt-2 p-3 border rounded-md bg-gray-50/70">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-center">
              <Link href="/universities" className="p-1.5 hover:bg-gray-200 rounded">universities</Link>
              <Link href="/lgas" className="p-1.5 hover:bg-gray-200 rounded">lgas</Link>
              <Link href="/states" className="p-1.5 hover:bg-gray-200 rounded">states</Link>
              <Link href="/zones" className="p-1.5 hover:bg-gray-200 rounded">geopolzones</Link>
            </div>
          </div>
        )}
      </div>

      {/* Tablet & Desktop Header (Single-Row) */}
      <div className="hidden md:flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-green-800">dis4dat.com</Link>
        <div className="flex-1 max-w-lg mx-8">
          <input type="search" placeholder="search dis4dat.com..." className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/post" className="text-base font-medium">Post Ad</Link>
          <Link href="/account" className="text-base font-medium text-white bg-green-700 px-4 py-2 rounded-lg">Account</Link>
        </div>
      </div>
    </header>
  );
}