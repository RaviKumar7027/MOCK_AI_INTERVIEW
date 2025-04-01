"use client";
import React, { useEffect } from 'react'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import { usePathname } from 'next/navigation';
function Header() {

    const path = usePathname();
    useEffect(()=>{
        console.log(path)
    },[])
    return (
        <div className="flex items-center justify-between bg-gray-900 px-6 py-4 shadow-lg">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" width={45} height={50} alt="Logo" />
            <span className="text-xl font-semibold text-gray-200 tracking-wider">
              MOCK_AI_INTERVIEW
            </span>
          </div>
          <ul className="hidden md:flex gap-8 text-gray-300 font-medium">

  <li
    className={`hover:text-white transition duration-200 cursor-pointer ${
      path === "/dashboard" ? "text-red-500 underline underline-offset-4" : ""
    }`}
  >
    DASHBOARD
  </li>
  <li
    className={`hover:text-white transition duration-200 cursor-pointer ${
      path === "/dashboard/questions" ? "text-red-500 underline underline-offset-4" : ""
    }`}
  >
    QUESTIONS
  </li>
  <li
    className={`hover:text-white transition duration-200 cursor-pointer ${
      path === "/dashboard/upgrade" ? "text-red-500 underline underline-offset-4" : ""
    }`}
  >
    UPGRADE
  </li>
  <li
    className={`hover:text-white transition duration-200 cursor-pointer ${
      path === "/dashboard/how-it-works" ? "text-red-500 underline underline-offset-4" : ""
    }`}
  >
    HOW IT WORKS?
  </li>
</ul>

          <div>
            <UserButton />
          </div>
        </div>
      );
}

export default Header