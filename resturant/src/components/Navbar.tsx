"use client";
import React, { useState } from "react";
import Menu from "./Menu";
import Link from "next/link";

import Image from "next/image";

const Navbar = () => {
  const [user, setUser] = useState(false);
  const [active, setActive] = useState("/");
  // Track active for nav and buttons
  const setActiveNav = (route: string) => setActive(route);
  return (
    <div className="h-14 md:h-22 w-full bg-white shadow-md flex items-center px-4 md:px-10 border-b border-b-amber-950/20 z-50 sticky top-0 left-0">
      {/* LOGO LEFT */}
      <div className="flex items-center flex-shrink-0">
        <Link
          href="/"
          className="text-3xl font-extrabold font-family-roboto flex items-center justify-center tracking-wide"
        >
          <span className="text-amber-800 text-4xl drop-shadow">Z</span>
          <span className="ml-1 text-black">estza</span>
        </Link>
      </div>
      {/* RIGHT SIDE: LINKS + MENU + CONTACT */}
      <div className="flex flex-1 items-center justify-end">
        {/* DESKTOP LINKS - Centered & Styled */}
        <div className="hidden md:flex gap-10 mx-auto justify-center items-center flex-1 text-lg font-semibold">
          <Link
            href="/"
            className={`px-3 py-1 rounded-lg transition-colors ${
              active === "/" ? "text-amber-800" : "text-black"
            } hover:text-amber-800`}
            onClick={() => setActiveNav("/")}
          >
            Homepage
          </Link>
          <Link
            href="/menu"
            className={`px-3 py-1 rounded-lg transition-colors ${
              active === "/menu" ? "text-amber-800" : "text-black"
            } hover:text-amber-800`}
            onClick={() => setActiveNav("/menu")}
          >
            Menu
          </Link>
          <Link
            href="/contact"
            className={`px-3 py-1 rounded-lg transition-colors ${
              active === "/contact" ? "text-amber-800" : "text-black"
            } hover:text-amber-800`}
            onClick={() => setActiveNav("/contact")}
          >
            Contact
          </Link>
        </div>
        {/* CONTACT & LOGIN/ORDERS */}
        <div className="hidden md:flex gap-6 items-center justify-end flex-1">
          <div className="flex items-center gap-2 cursor-pointer bg-amber-900 px-2 py-1 rounded-lg shadow-sm hover:bg-amber-950  transition-colors">
            <Image
              src="/tempory/phone.png"
              alt="Phone"
              width={22}
              height={22}
            />
            <span className="font-medium text-white">0112345678</span>
          </div>
          {!user ? (
            <Link
              href="/login"
              className="px-4 py-1 rounded-lg bg-amber-800 text-white hover:bg-amber-950 transition-colors font-semibold shadow"
              onClick={() => setUser(true)}
            >
              Login
            </Link>
          ) : (
            <>
              <Link
                href="/orders"
                className={`px-4 py-1 rounded-lg font-semibold shadow transition-colors ${
                  active === "/orders"
                    ? "bg-white text-black"
                    : "bg-amber-800 text-white"
                } hover:bg-amber-950`}
                onClick={() => setActiveNav("/orders")}
              >
                Orders
              </Link>
              <Link
                href="/cart"
                className={`px-4 py-1 rounded-lg font-semibold shadow transition-colors ${
                  active === "/cart"
                    ? "bg-white text-black"
                    : "bg-amber-800 text-white"
                } hover:bg-amber-950`}
                onClick={() => setActiveNav("/cart")}
              >
                Cart
              </Link>
            </>
          )}
        </div>
        {/* MOBILE MENU */}
        <div className="md:hidden ml-4">
          <Menu />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
