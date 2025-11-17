import React from "react";
import Spline from "@splinetool/react-spline";

export const Hero = () => {
  return (
    <main className="relative min-h-screen flex items-start justify-between px-12 py-24 text-white">
      {/* Blur Background */}
      <div className="absolute top-[20%] left-[-10%] w-[40rem] h-[40rem] bg-[#e99b63] blur-3xl opacity-50 -z-10 rounded-full"></div>
      <div className="absolute top-[50%] right-[-10%] w-[40rem] h-[40rem] bg-indigo-500 blur-3xl opacity-40 -z-20 rounded-full"></div>

      {/* Left Content */}
      <div className="flex flex-col gap-6 max-w-lg relative z-10">
        <h1 className="text-3xl font-bold">Email For</h1>
        <h1 className="text-3xl font-bold">Developers</h1>
        <h2 className="text-lg text-gray-300">
          Welcome to our platform! We provide tools and resources for developers
          to build modern web applications faster and more efficiently.
        </h2>

        {/* Documentation Box & Get Started side by side */}
        <div className="flex items-center gap-3 mt-4">
          <div className="flex items-center gap-2 text-black bg-white rounded-lg px-4 py-2 shadow hover:bg-gray-100 transition cursor-pointer text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4a2 2 0 012 2v2H8V5a2 2 0 012-2z"
              />
            </svg>
            <span className="font-medium">Documentation</span>
          </div>

          <a
            href="#get-started"
            className="inline-block px-4 py-2 rounded-lg bg-white text-black font-medium text-sm shadow hover:bg-gray-100 transition"
          >
            Get Started
          </a>
        </div>
      </div>

      {/* Right 3D Spline */}
      <div className="w-1/2 h-[600px] relative z-10">
        <Spline scene="https://prod.spline.design/mQlRRNKg-u3JzXsp/scene.splinecode" />
      </div>
    </main>
  );
};
