
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const genericHamburgerLine = `h-1 w-6 my-1 rounded-full bg-white transition ease transform duration-300`;

  return (
    <nav className="bg-gray-900 shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-6 py-3 md:flex md:justify-between md:items-center">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center text-2xl font-bold text-white hover:text-gray-200">
            <img src="/cake.svg" alt="Krishna Logo" className="h-8 w-8 mr-2" />
            Krishna
          </Link>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-200 hover:text-gray-400 focus:outline-none focus:text-gray-400"
              aria-label="toggle menu"
            >
                <div className="flex flex-col h-12 w-12 border-2 border-white rounded justify-center items-center group">
                    <div
                        className={`${genericHamburgerLine} ${isOpen ? "rotate-45 translate-y-3" : ""}`}
                    />
                    <div className={`${genericHamburgerLine} ${isOpen ? "opacity-0" : ""}`} />
                    <div
                        className={`${genericHamburgerLine} ${isOpen ? "-rotate-45 -translate-y-3" : ""}`}
                    />
                </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu open: "block", Menu closed: "hidden" */}
        <div className={`w-full md:flex md:items-center md:justify-end ${isOpen ? 'block' : 'hidden'}`}>
          <div className="flex flex-col -mx-4 md:flex-row md:items-center md:mx-0 md:space-x-10">
            <Link href="/produits" className="py-2 px-4 text-lg text-white font-semibold hover:bg-gray-700 rounded-lg transition-colors duration-300">Produits</Link>
            <Link href="/admin" className="py-2 px-4 text-lg text-white font-semibold hover:bg-gray-700 rounded-lg transition-colors duration-300">Admin</Link>
            <a href="https://wa.me/+243998525877" target="_blank" rel="noopener noreferrer" className="py-2 px-4 text-lg text-white font-semibold hover:bg-gray-700 rounded-lg transition-colors duration-300">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
