"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { MdHomeFilled } from "react-icons/md";
import { RiGalleryFill, RiArrowDropDownLine } from "react-icons/ri";
import { BsCameraVideoFill } from "react-icons/bs";
import { FaFile, FaBrush, FaSun, FaMoon, FaBell } from "react-icons/fa";
import { GiPaintBrush } from "react-icons/gi";
import { IoMdHeadset } from "react-icons/io";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex justify-between items-center p-4 shadow-md dark:bg-gray-900 dark:text-white">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold">Logo</h1>
        <RiArrowDropDownLine size={24} />
      </div>

      <nav className="hidden md:flex justify-between items-center gap-8 bg-gray-100 dark:bg-gray-800 py-2 px-4 rounded-md">
        <Link href="/">
          <MdHomeFilled size={20} />
        </Link>
        <Link href="/">
          <RiGalleryFill size={20} />
        </Link>
        <Link href="/">
          <BsCameraVideoFill size={20} />
        </Link>
        <Link href="/">
          <GiPaintBrush size={20} />
        </Link>
        <Link href="/">
          <FaBrush size={20} />
        </Link>
        <Link href="/">
          <FaFile size={20} />
        </Link>
      </nav>

      <div className="hidden md:flex justify-between items-center gap-4">
        <div className="flex items-center">
          <RiGalleryFill className="mr-2" />
          <p>Gallery</p>
        </div>
        <div className="flex items-center">
          <IoMdHeadset className="mr-2" />
          <p>Support</p>
        </div>
        <FaBell />

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-md bg-gray-200 dark:bg-gray-700"
        >
          {theme === "dark" ? (
            <FaSun className="text-yellow-400" />
          ) : (
            <FaMoon className="text-gray-900" />
          )}
        </button>
      </div>

      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-2xl">
        ☰
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md p-4 flex flex-col gap-4 md:hidden">
          <Link href="/">Home</Link>
          <Link href="/">Gallery</Link>
          <Link href="/">Videos</Link>
          <Link href="/">Paint</Link>
          <Link href="/">Files</Link>

          <div className="flex justify-between items-center mt-2">
            <span className="flex items-center gap-2">
              <RiGalleryFill /> Gallery
            </span>
            <span className="flex items-center gap-2">
              <IoMdHeadset /> Support
            </span>
          </div>

          <div className="flex gap-4 items-center">
            <FaBell />

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-md bg-gray-200 dark:bg-gray-700"
            >
              {theme === "dark" ? (
                <FaSun className="text-yellow-400" />
              ) : (
                <FaMoon className="text-gray-900" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
