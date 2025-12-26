"use client";

import { useAppDispatch, useAppSelector } from "@/app/redux";
import { setIsSidebarCollapsed } from "@/state";
import {
  Archive,
  CircleDollarSign,
  Clipboard,
  Layout,
  LucideIcon,
  Menu,
  SlidersHorizontal,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface SidebarLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isCollapsed: boolean;
}

const SidebarLink = ({
  href,
  icon: Icon,
  label,
  isCollapsed,
}: SidebarLinkProps) => {
  const pathname = usePathname();
  const isActive =
    pathname === href || (pathname === "/" && href === "/dashboard");

  return (
    <Link href={href}>
      <div
        className={`
          cursor-pointer
          flex items-center gap-3
          transition-colors
          ${
            isCollapsed
              ? "justify-center py-4"
              : "justify-start px-8 py-4"
          }
          hover:bg-accent hover:text-foreground
          ${
            isActive
              ? "bg-accent text-foreground font-semibold"
              : "text-muted-foreground"
          }
        `}
      >
        <Icon className="w-6 h-6 text-muted-foreground" />

        <span
          className={`${
            isCollapsed ? "hidden" : "block"
          } font-medium`}
        >
          {label}
        </span>
      </div>
    </Link>
  );
};

const Sidebar = () => {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed
  );

  const toggleSidebar = () => {
    dispatch(setIsSidebarCollapsed(!isSidebarCollapsed));
  };

  const sidebarClassNames = `
    fixed z-40 h-full
    flex flex-col
    transition-all duration-300
    overflow-hidden
    shadow-md
    bg-background text-foreground
    ${isSidebarCollapsed ? "w-0 md:w-16" : "w-72 md:w-64"}
  `;

  return (
    <div className={sidebarClassNames}>
      {/* TOP LOGO */}
      <div
        className={`
          flex items-center justify-between gap-3
          pt-8
          ${isSidebarCollapsed ? "px-5" : "px-8"}
        `}
      >
        <Image
          src="/next.svg"
          alt="edstock-logo"
          width={28}
          height={28}
          className="rounded"
        />

        <h1
          className={`${
            isSidebarCollapsed ? "hidden" : "block"
          } font-extrabold text-2xl text-foreground`}
        >
          EDSTOCK
        </h1>

        <button
          onClick={toggleSidebar}
          className="md:hidden px-3 py-3 rounded-full bg-muted hover:bg-accent transition-colors"
        >
          <Menu className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* LINKS */}
      <div className="grow mt-8">
        <SidebarLink
          href="/dashboard"
          icon={Layout}
          label="Dashboard"
          isCollapsed={isSidebarCollapsed}
        />
        <SidebarLink
          href="/inventory"
          icon={Archive}
          label="Inventory"
          isCollapsed={isSidebarCollapsed}
        />
        <SidebarLink
          href="/products"
          icon={Clipboard}
          label="Products"
          isCollapsed={isSidebarCollapsed}
        />
        <SidebarLink
          href="/users"
          icon={User}
          label="Users"
          isCollapsed={isSidebarCollapsed}
        />
        <SidebarLink
          href="/settings"
          icon={SlidersHorizontal}
          label="Settings"
          isCollapsed={isSidebarCollapsed}
        />
        <SidebarLink
          href="/expenses"
          icon={CircleDollarSign}
          label="Expenses"
          isCollapsed={isSidebarCollapsed}
        />
      </div>

      {/* FOOTER */}
      {!isSidebarCollapsed && (
        <div className="mb-10">
          <p className="text-center text-xs text-muted-foreground">
            &copy; 2024 Edstock
          </p>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
