"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b">
      <div className="container max-w-screen-lg mx-auto flex justify-between items-center px-4 py-4 ">
        
        <Link href="/" className="text-2xl font-bold">
          Portfolio
        </Link>

        <nav>
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href="/"
                className={`text-m px-3 py-2 rounded-md transition ${
                  pathname === "/"
                    ? "underline text-black"
                    : "text-gray-700 hover:text-black hover:bg-gray-100"
                }`}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                className={`text-m px-3 py-2 rounded-md transition ${
                  pathname === "/about"
                    ? "underline text-black"
                    : "text-gray-700 hover:text-black hover:bg-gray-100"
                }`}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/project"
                className={`text-m px-3 py-2 rounded-md transition ${
                  pathname === "/project"
                    ? "underline text-black"
                    : "text-gray-700 hover:text-black hover:bg-gray-100"
                }`}
              >
                Projects
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className={`text-m px-3 py-2 rounded-md transition ${
                  pathname === "/contact"
                    ? "underline text-black"
                    : "text-gray-700 hover:text-black hover:bg-gray-100"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}