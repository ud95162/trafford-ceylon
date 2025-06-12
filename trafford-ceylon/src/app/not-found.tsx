'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center p-6">
      <h1 className="text-4xl font-bold text-[#3A6802] mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-6">
        Oops! The page you are looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="text-white bg-[#3A6802] px-6 py-2 rounded-full hover:bg-[#2c5000] transition"
      >
        Go to Home
      </Link>
    </div>
  );
}