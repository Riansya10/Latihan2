"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-white font-bold text-lg">MyWebsite</h1>
        <ul className="flex space-x-6">
          <li><Link href="/" className="text-white hover:underline">Home</Link></li>
          <li><Link href="/blog/1" className="text-white hover:underline">Blog</Link></li>
          <li><Link href="/about" className="text-white hover:underline">About</Link></li>
          <li><Link href="/contact" className="text-white hover:underline">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
