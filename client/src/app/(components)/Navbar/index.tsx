"use client";

import { useAppDispatch, useAppSelector } from "@/app/redux";
import { setIsDarkMode, setIsSidebarCollapsed } from "@/state";
import { Bell, Menu, Moon, Settings, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed
  );
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  const toggleSidebar = () => {
    dispatch(setIsSidebarCollapsed(!isSidebarCollapsed));
  };

  const toggleDarkMode = () => {
    dispatch(setIsDarkMode(!isDarkMode));
  };

  return (
    <div className="flex justify-between items-center w-full mb-7 text-foreground">
      {/* LEFT SIDE */}
      <div className="flex items-center gap-5">
        <button
          onClick={toggleSidebar}
          className="px-3 py-3 rounded-full bg-muted hover:bg-accent transition-colors"
        >
          <Menu className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className="relative">
          <input
            type="search"
            placeholder="Start typing to search groups & products"
            className="
              pl-10 pr-4 py-2
              w-50 md:w-60
              rounded-lg
              border border-border
              bg-background
              text-foreground
              placeholder:text-muted-foreground
              focus:outline-none
              focus:border-primary
            "
          />

          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Bell className="text-muted-foreground" size={20} />
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-5">
          <button onClick={toggleDarkMode}>
            {isDarkMode ? (
              <Sun className="cursor-pointer text-muted-foreground" size={24} />
            ) : (
              <Moon className="cursor-pointer text-muted-foreground" size={24} />
            )}
          </button>

          <div className="relative">
            <Bell className="cursor-pointer text-muted-foreground" size={24} />
            <span
              className="
                absolute -top-2 -right-2
                inline-flex items-center justify-center
                px-[0.4rem] py-1
                text-xs font-semibold
                rounded-full
                bg-destructive
                text-destructive-foreground
              "
            >
              3
            </span>
          </div>

          <hr className="w-0 h-7 border-l border-border mx-3" />

          <div className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/next.svg"
              alt="Profile"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <span className="font-semibold text-foreground">Ed Roh</span>
          </div>
        </div>

        <Link href="/settings">
          <Settings className="cursor-pointer text-muted-foreground" size={24} />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
