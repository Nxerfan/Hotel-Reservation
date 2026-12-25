"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

const navLinks: NavLink[] = [
  { label: "خانه", href: "/" },
  { label: "خرید", href: "/shop" },
  { label: "بلاگ", href: "/blog" },
  { label: "درباره", href: "/about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string): boolean =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const [openedAtPath, setOpenedAtPath] = useState(pathname);
  const menuIsOpen = isOpen && openedAtPath === pathname;

  const toggleMenu = () => {
    setOpenedAtPath(pathname);
    setIsOpen((prev) => (openedAtPath === pathname ? !prev : true));
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!menuIsOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuIsOpen]);

  return (
    <header className="w-full h- bg-[#0e1a14] text-white">
      <nav
        dir="rtl"
        aria-label="ناوبری اصلی"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-20 items-center justify-between">
          <Link href="/" onClick={closeMenu}>
            <Image
              src="/image.png"
              alt="لوگو"
              width={100}
              height={60}
              priority
              className="h-auto w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`transition-colors hover:text-red-400 ${
                    isActive(href) ? "text-red-400" : "text-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/login"
            className="hidden rounded-lg bg-red-500 px-5 py-2.5 transition-colors hover:bg-red-600 md:inline-flex"
          >
            ورود
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-label={menuIsOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuIsOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
          >
            {menuIsOpen ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>
        </div>

        {menuIsOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-gray-700 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`block rounded-lg px-4 py-3 transition-colors hover:bg-gray-800 ${
                      isActive(href) ? "bg-gray-800 text-red-400" : "text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/login"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center rounded-lg bg-red-500 px-4 py-3 transition-colors hover:bg-red-600"
            >
              ورود
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
