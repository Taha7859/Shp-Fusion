"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-100 
                 px-4 py-10 sm:py-16 md:py-20 pt-[120px] sm:pt-[140px] md:pt-[160px]"
    >
      {/* ↑ pt-[120px] adds space below sticky header */}
      <div className="w-full max-w-2xl p-6 sm:p-8 bg-white rounded-2xl shadow-lg">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-gray-900">
          Request Custom Package
        </h1>
        <p className="text-gray-600 mb-8 text-center text-sm sm:text-base">
          Please provide details about your requirements and preferences
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Requirement Section */}
          <div>
            <label
              htmlFor="requirement"
              className="block font-semibold text-lg mb-2 text-gray-800"
            >
              1. Requirement in details{" "}
              <span className="text-gray-600 text-sm">
                (like: Colour, theme etc.)
              </span>
            </label>
            <textarea
              id="requirement"
              rows={4}
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black/30 text-gray-800"
              placeholder="Write your requirements here..."
            />
          </div>

          {/* Additional Section */}
          <div>
            <label
              htmlFor="additional"
              className="block font-semibold text-lg mb-2 text-gray-800"
            >
              2. Any additional expectations
            </label>
            <textarea
              id="additional"
              rows={3}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black/30 text-gray-800"
              placeholder="Optional"
            />
          </div>

          {/* File Upload */}
          <div>
            <label
              htmlFor="fileUpload"
              className="block font-semibold text-lg mb-2 text-gray-800"
            >
              3. Upload reference
            </label>
            <input
              id="fileUpload"
              type="file"
              onChange={handleFileChange}
              className="block w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black/30"
            />
            {file && (
              <p className="mt-2 text-sm text-gray-600">
                Selected file: {file.name}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Link
            href="/pricing"
            className="group relative flex items-center justify-center font-semibold text-sm sm:text-base
                       bg-black text-white shadow hover:bg-black/90 h-11 sm:h-12 px-6 w-full rounded-full
                       transition-all duration-300 ease-out hover:ring-2 hover:ring-black hover:ring-offset-2"
          >
            <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
            <span>Submit your order</span>
            <div className="ml-3 bg-white rounded-full h-6 w-6 flex justify-center items-center">
              <ArrowRight className="text-black h-4" />
            </div>
          </Link>

          <p className="text-center text-sm text-gray-500 mt-4">
            We’ll review your requirements and get back within 24 hours with a
            custom proposal.
          </p>
        </form>
      </div>
    </div>
  );
}
