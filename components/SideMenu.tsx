import Link from "next/link";
import React from "react";
import menuItems from "@/settings/menu.json";

interface Props {
  isMenuOpen: boolean;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideMenu: React.FC<Props> = ({ isMenuOpen, setIsMenuOpen }) => {
  //   const menuItems = [
  //     { href: "/", label: "Home" },
  //     { href: "/", label: "Furniture" },
  //     { href: "/", label: "Kitchens" },
  //     { href: "/", label: "Contact" },
  //   ];

  return (
    <>
      <div
        className={`w-screen sm:w-64 h-screen shadow py-4  fixed top-0 right-0 z-30 bg-slate-900 transition ease transform duration-300 ${
          isMenuOpen ? "" : "translate-x-full"
        } `}
      >
        <div className="mt-10 flex flex-wrap justify-between items-center mx-auto">
          <ul className="w-full">
            {menuItems.map((item) => (
              <li key={item.label} className="hover:bg-slate-500 w-full">
                <Link
                  className="block px-4 py-2 w-full h-full"
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
