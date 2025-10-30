"use client";

import Link from "next/link";
import React, { useState } from "react";
import BurgerMenu from "./BurgerMenu";
import SideMenu from "./SideMenu";
import { useScreenSize } from "@/utils/useScreenSize";
import menuItems from "@/settings/menu.json";

const AppBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { width, md } = useScreenSize();
  // console.log("width", width);
  return (
    <nav className="text-white fixed top-0 left-0 right-0 z-10 h-14">
      <div className="flex justify-between items-center mx-auto px-3">
        <Link href="/" className="py-3">
          <h1 className="self-center text-2xl font-semibold">Alisdair James</h1>
        </Link>
        {width >= md && (
          <ul className="flex flex-row space-x-8 font-medium">
            {menuItems.map((item) => (
              <li key={item.label} className="w-full">
                <Link
                  className="relative inline-block px-4 py-1 w-auto h-full font-semibold tracking-widest text-white before:content-[''] before:absolute before:w-0 before:h-[2px] before:bg-white before:left-1/2 before:bottom-0 before:-translate-x-1/2 before:transition-[width] before:duration-300 hover:before:w-full"
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div>
          {width < md && (
            <BurgerMenu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          )}
        </div>
      </div>
      {width < md && (
        <SideMenu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      )}
    </nav>
  );
};

export default AppBar;
