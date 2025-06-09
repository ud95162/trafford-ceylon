'use client';

import { Mail, Instagram, Phone } from 'lucide-react';
import Image from 'next/image';

export default function Header() {
  return (
    <header>
      
{/* Top Yellow Bar */}
<div className="bg-[#E2CB29] text-white h-10 flex items-center justify-center px-6 text-sm leading-none relative">
  <span className="font-medium flex items-center h-full">AWAKEN YOUR SENSES</span>
  <div className="flex items-center gap-3 h-full absolute right-6">
    <Mail size={18} className="text-white" />
    <Instagram size={18} className="text-white" />
    <Phone size={18} className="text-white" />
  </div>
</div>



      {/* Bottom Green Bar */}
      {/* Bottom Green Bar */}
<div className="bg-[#3A6802] px-6 py-4 grid grid-cols-3 items-center">
  {/* Left Navigation */}
  <nav className="flex gap-6 text-white text-m items-center justify-start">
    {['Home', 'Our Teas', 'Wholesale', 'About Us', 'Contact Us'].map((item, i) => (
      <a
        key={i}
        href="#"
        className={`hover:underline ${item === 'Home' ? 'text-[#E2CB29] underline' : ''}`}
      >
        {item}
      </a>
    ))}
  </nav>

  {/* Logo */}
  <div className="flex justify-center">
    <Image
      src="/logo.png"
      alt="TRAFFORD CEYLON"
      width={130}
      height={40}
    />
  </div>

  {/* Search Bar */}
  <div className="flex justify-end">
    <div className="flex items-center bg-white px-4 py-2 rounded-full w-80 shadow-sm">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 3.5a7.5 7.5 0 0013.15 13.15z"
        />
      </svg>
      <input
        type="text"
        placeholder="Search..."
        className="ml-2 outline-none w-full text-sm text-gray-600"
      />
      <select className="ml-2 text-gray-700 text-sm bg-transparent outline-none">
        <option>All</option>
        <option>Tea</option>
      </select>
    </div>
  </div>
</div>

    </header>
  );
}
