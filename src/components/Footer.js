import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full text-center p-4 mt-auto border-t">
      <div className="flex justify-center items-center space-x-4 text-xs text-gray-600">
        <span>©2025 dis4dat</span>
        <Link href="/help" className="hover:underline">help</Link>
        <Link href="/safety" className="hover:underline">safety</Link>
        <Link href="/privacy" className="hover:underline">privacy</Link>
        <Link href="/terms" className="hover:underline">terms</Link>
        <Link href="/about" className="hover:underline">about</Link>
      </div>
    </footer>
  );
}