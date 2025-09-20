"use client";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      {/* Hero Section */}
      <h1 className="text-5xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg mb-6 max-w-xl text-center">
        This is a simple home page built with Next.js 15 and Tailwind CSS.
      </p>

      {/* Button */}
      <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
        Get Started
      </button>
    </div>
  );
};

export default Page;
