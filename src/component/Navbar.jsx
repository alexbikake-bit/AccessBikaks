import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <div>
      <nav className="w-full h-20 bg-teal-400 flex items-center justify-center gap-4 text-white">
        <Link className="text-2xl" href="/">Home</Link>
        <Link className="text-2xl" href="/about">
          About
        </Link>
        <Link className="text-2xl" href="/contact">
          Contact
        </Link>
        <Link className="text-2xl" href="/faq">
          FAQ
        </Link>
        <Link className="text-2xl" href="/services">
          Services
        </Link>
        <Link className="text-2xl" href="/Blog">
          Blog
        </Link>
      </nav>
    </div>
  );
}
