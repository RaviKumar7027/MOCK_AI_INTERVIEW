"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Home() {
  const router = useRouter();
  
  const imageRef = useRef(null);

  useEffect(() => {
    gsap.from(".fade-in", { opacity: 0, y: 30, duration: 1, ease: "power2.out" });
    gsap.from(".image", { opacity: 0, scale: 0.8, duration: 1.2, ease: "power3.out" });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 text-gray-900 flex flex-col items-center justify-center">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-10 py-5 bg-opacity-10 backdrop-blur-md shadow-md">
        <h2 className="text-2xl font-bold text-white">MOCK_AI_INTERVIEW</h2>
        <div className="space-x-6 hidden md:flex">
          <a href="#" className="hover:text-blue-200 transition duration-300">How it Works</a>
          <a href="#" className="hover:text-blue-200 transition duration-300">Features</a>
          <a href="#" className="hover:text-blue-200 transition duration-300">Pricing</a>
          <a href="#" className="hover:text-blue-200 transition duration-300">About Us</a>
        </div>
        <Button onClick={() => router.push("/sign-in?redirect_url=http%3A%2F%2Flocalhost%3A3000%2Fdashboard")} className="bg-white text-gray-900 px-5 py-2 rounded-lg shadow-md hover:scale-105 transition">
          Sign In
        </Button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 mt-12">
        {/* Left Side Content */}
        <div  className="max-w-lg text-center md:text-left">
          <h1 className="text-5xl font-extrabold mb-5 text-white leading-tight">
           Placed yourself <span className="text-yellow-300">in better place.</span> Let's Move
          </h1>
          <p className="text-gray-200 mb-6">
            Give your preparation a next level with MOCK_AI_INTERVIEW
          </p>
          <Button onClick={() => router.push("/dashboard")} className="bg-yellow-400 px-6 py-3 rounded-lg text-gray-900 shadow-lg hover:scale-105 transition">
            Get Started
          </Button>
        </div>

        {/* Right Side Image */}
        <div ref={imageRef} className="mt-10 md:mt-0">
          <img src="/interview.png" alt="Webinar" className="max-w-md transform hover:scale-105 transition duration-500" />
        </div>
      </div>
    </div>
  );
}
