"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

export default function Header() {
  const path = usePathname();

  const nav = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Questions", href: "/dashboard/interview-questions" },
    { name: "How it Works?", href: "/dashboard/how" },
    { name: "History", href: "/history" }, // ✅ ADDED
  ];

  return (
    <div className="w-full sticky top-0 z-50 backdrop-blur-lg bg-[#020617]/80 border-b border-white/10">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <Link href="/">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent cursor-pointer">
            HireMeAI
          </h1>
        </Link>

        {/* NAV */}
        <div className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-sm transition-all duration-300 ${
                path === item.href
                  ? "text-white font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.name}

              {/* underline */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] w-full bg-gradient-to-r from-purple-400 to-indigo-500 transform transition-all duration-300 ${
                  path === item.href ? "scale-x-100" : "scale-x-0"
                } origin-left`}
              />
            </Link>
          ))}
        </div>

        {/* USER */}
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse hidden md:block"></div>
          <UserButton />
        </div>

      </div>
    </div>
  );
}