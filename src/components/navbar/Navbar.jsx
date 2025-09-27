import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { FaCircleUser } from "react-icons/fa6";

const navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div>
      <header className="bg-amber-800 fixed right-0 left-0 z-50">
        <nav className="max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center">
          <a href="#" className="text-3xl font-bold text-amber-200">
            Dona<span className="uppercase">T</span>
            <span className="text-amber-200">opia</span>
          </a>

          {/* Deskop Menu */}
          <ul className="md:flex items-center gap-x-15 hidden">
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-amber-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-200"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-200"
              >
                Process
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-200"
              >
                Contact us
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-x-5">
            {/* input field */}
            <div className="md:flex p-1 border-2 border-white rounded-full hidden text-white">
              <input
                type="text"
                name="pencarian"
                id="pencarian"
                placeholder="Search..."
                autoComplete="off"
                className="flex-1 h-[6vh] px-3 focus:outline-none "
              />
              <button className="bg-white text-amber-600 w-10 h-10 flex justify-center items-center rounded-full text-x1">
                <FaSearch />
              </button>
            </div>

            <a href="" className="text-white text-2xl hover:text-amber-200">
              <FaHeart />
            </a>
            <a href="" className="text-white text-2xl hover:text-amber-200">
              <FaShoppingBag />
            </a>
            <a
              href=""
              className="md:flex hidden text-white text-2xl hover:text-amber-200"
            >
              <FaCircleUser />
            </a>
            <a
              href=""
              className="text-zinc-300 text-3xl md:hidden"
              onClick={(e) => {
                e.preventDefault();
                toggleMenu();
              }}
            >
              {showMenu ? <TbMenu3 /> : <TbMenu2 />}
            </a>
          </div>

          {/* mobile menu */}
          <ul
            className={` bg-amber-600/15 backdrop-blur-xl rounded-xl flex flex-col gap-y-12 items-center gap-x-15 p-10 md:hidden absolute top-30 -left-full transform -translate-x-1/2 shadow-xl transition-all duration-500 ${
              showMenu ? "left-1/2" : ""
            }`}
          >
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-600"
              >
                Login
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-amber-600"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-600"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-600"
              >
                Process
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold Tracking-wider text-white hover:text-amber-600"
              >
                Contact us
              </a>
            </li>
            <li className="flex p-1 border-2 border-amber-600 rounded-full md:hidden">
              <input
                type="text"
                name="pencarian"
                id="pencarian"
                placeholder="Search..."
                autoComplete="off"
                className="border-flex-1 h-[6vh] px-3 focus:outline-none"
              />
              <button className="bg-amber-800 text-white w-10 h-10 flex justify-center items-center rounded-full text-x1">
                <FaSearch />
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
};

export default navbar;
