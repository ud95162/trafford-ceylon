"use client";

import type React from "react";

import { useState, useEffect, Suspense } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Mail, Instagram, Phone } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Our Teas", href: "/our-teas" },
  { name: "Wholesale", href: "/wholesale" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact-us" },
];

function HeaderContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("All");

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Get search query from URL params
    const query = searchParams.get("search") || "";
    const category = searchParams.get("category") || "All";
    setSearchQuery(query);
    setSearchCategory(category);
  }, [searchParams]);

  useEffect(() => {
    if (pathname !== "/") {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      // Navigate to our-teas page with search parameters
      const params = new URLSearchParams();
      params.set("search", searchQuery.trim());
      if (searchCategory !== "All") {
        params.set("category", searchCategory);
      }

      router.push(`/our-teas?${params.toString()}`);
      setIsMenuOpen(false); // Close mobile menu if open
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSearchCategory(e.target.value);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm transition-all duration-300 ease-in-out">
      {/* Top Yellow Bar */}
      <div
        className={`bg-[#E2CB29] text-white flex items-center justify-center px-6 text-sm leading-none relative transition-all duration-300 ease-in-out ${
          isScrolled ? "h-8" : "h-10"
        }`}
      >
        <span className="font-medium flex items-center h-full font-serif">
          AWAKEN YOUR SENSES
        </span>
        <div className="flex items-center gap-3 h-full absolute right-6">
          <a href="mailto:wholesale@traffordceylon.com" aria-label="Email">
            <Mail
              size={isScrolled ? 16 : 18}
              className="text-white transition-all duration-300 hover:text-[#3A6802]"
            />
          </a>
          <a
            href="https://www.instagram.com/traffordceylon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Instagram
              size={isScrolled ? 16 : 18}
              className="text-white transition-all duration-300 hover:text-[#3A6802]"
            />
          </a>
          <a href="tel:+15626155561" aria-label="Phone">
            <Phone
              size={isScrolled ? 16 : 18}
              className="text-white transition-all duration-300 hover:text-[#3A6802]"
            />
          </a>
        </div>
      </div>

      {/* Desktop View - Green Bar */}
      <div
        className={`bg-[#3A6802] px-6 hidden lg:grid grid-cols-3 items-center font-serif transition-all duration-300 ease-in-out ${
          isScrolled ? "py-1" : "py-1"
        }`}
      >
        {/* Left Navigation */}
        <nav className="flex gap-6 text-white text-md items-center justify-start">
          {navigationLinks.map((link) => {
            const isActive =
              pathname === link.href || (link.href === "/" && pathname === "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`hover:underline underline-offset-8 transition-all duration-300 ${
                  isActive ? "text-[#E2CB29] underline" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="TRAFFORD CEYLON"
              width={isScrolled ? 70 : 130}
              height={isScrolled ? 22 : 40}
              className="transition-all duration-300 ease-in-out"
            />
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex justify-end">
          <form onSubmit={handleSearch} className="w-full flex justify-end">
            <div
              className={`flex items-center bg-white px-4 rounded-full shadow-sm transition-all duration-300 ease-in-out ${
                isScrolled ? "py-1 w-72" : "py-2 w-80"
              }`}
            >
              <button type="submit" className="flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`text-gray-500 hover:text-[#3A6802] transition-all duration-300 cursor-pointer ${
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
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
              </button>
              <input
                type="text"
                placeholder="Search teas..."
                value={searchQuery}
                onChange={handleSearchInputChange}
                className="ml-2 outline-none w-full text-sm text-gray-600"
              />
              <select
                value={searchCategory}
                onChange={handleCategoryChange}
                className="ml-2 text-gray-700 text-sm bg-transparent outline-none"
              >
                <option value="All">All</option>
                <option value="Tea">Our Tea</option>
              </select>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden bg-[#3A6802] px-6 py-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/logo.png"
              alt="TRAFFORD CEYLON"
              width={100}
              height={30}
              className="transition-all duration-300 ease-in-out"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="text-white p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <form onSubmit={handleSearch} className="mt-3">
          <div className="flex items-center bg-white px-4 rounded-full shadow-sm">
            <button type="submit" className="flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-500 hover:text-[#3A6802] transition-all duration-300 cursor-pointer"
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
            </button>
            <input
              type="text"
              placeholder="Search teas..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              className="ml-2 outline-none w-full text-sm text-gray-600 py-2"
            />
            <select
              value={searchCategory}
              onChange={handleCategoryChange}
              className="ml-2 text-gray-700 text-sm bg-transparent outline-none"
            >
              <option value="All">All</option>
              <option value="Tea">Our Tea</option>
            </select>
          </div>
        </form>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="mt-4 pb-4">
            <div className="flex flex-col space-y-3 text-white">
              {navigationLinks.map((link) => {
                const isActive =
                  pathname === link.href || (link.href === "/" && pathname === "/");
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`hover:underline underline-offset-8 transition-all duration-300 ${
                      isActive ? "text-[#E2CB29] underline" : "text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense fallback={
      <header className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="bg-[#E2CB29] text-white flex items-center justify-center px-6 text-sm leading-none h-10">
          <span className="font-medium flex items-center h-full font-serif">
            AWAKEN YOUR SENSES
          </span>
        </div>
        <div className="bg-[#3A6802] px-6 py-1 hidden lg:grid grid-cols-3 items-center font-serif">
          <div className="flex gap-6 text-white text-md items-center justify-start">
            {navigationLinks.map((link) => (
              <span key={link.name} className="text-white">
                {link.name}
              </span>
            ))}
          </div>
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="TRAFFORD CEYLON"
              width={130}
              height={40}
            />
          </div>
          <div className="flex justify-end">
            <div className="flex items-center bg-white px-4 rounded-full shadow-sm py-2 w-80">
              <span className="text-gray-500">Search teas...</span>
            </div>
          </div>
        </div>
      </header>
    }>
      <HeaderContent />
    </Suspense>
  );
}
