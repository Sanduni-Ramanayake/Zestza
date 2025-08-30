"use client";

import React, { useState } from "react";
import Menu from "./Menu";
import Link from "next/link";

const links = [
  { id: 1, title: "Homepage", url: "/" },
  { id: 2, title: "Menu", url: "/menu" },
  { id: 3, title: "Working Hours", url: "/" },
  { id: 4, title: "Contact", url: "/" },
];

const MenuButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <div
        className="text-3xl cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "✕" : "☰"}
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div
          className="absolute top-12 right-0 bg-white shadow-md p-4 z-50 rounded-md"
          style={{ width: "300px", height: "150px" }}
        >
          {links.map((item) => (
            <Link href={item.url} key={item.id} onClick={() => setOpen(false)}>
              {item.title}
            </Link>
          ))}
          <Menu />
        </div>
      )}
    </div>
  );
};

export default MenuButton;
