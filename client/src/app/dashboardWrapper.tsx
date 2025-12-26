"use client";

import React, { useEffect } from "react";
import Navbar from "@/app/(components)/Navbar";
import Sidebar from "@/app/(components)/Sidebar";
import StoreProvider, { useAppSelector } from "./redux";

/**
 * This component:
 * - Applies tw-colors theme classes (theme-light / theme-dark)
 * - Does NOT use Tailwind dark mode
 * - Uses only semantic theme-aware colors
 */
const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed
  );
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  /**
   * Apply tw-colors theme classes to <html>
   * This is the ONLY place theme switching happens
   */
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("theme-dark", isDarkMode);
    root.classList.toggle("theme-light", !isDarkMode);
  }, [isDarkMode]);

  return (
    <div className="flex w-full min-h-screen bg-background text-foreground">
      <Sidebar />

      <main
        className={`flex flex-col w-full h-full py-7 px-9 bg-background transition-all ${
          isSidebarCollapsed ? "md:pl-24" : "md:pl-72"
        }`}
      >
        <Navbar />
        {children}
      </main>
    </div>
  );
};

const DashboardWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </StoreProvider>
  );
};

export default DashboardWrapper;
