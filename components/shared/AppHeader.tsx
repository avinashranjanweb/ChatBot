"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from "@tabler/icons-react";
import { useSidebar } from "@/context/SidebarContext";
import NotificationDropdown from "@/components/header/NotificationDropdown";
import UserDropdown from "@/components/header/UserDropdown";

export default function AppHeader() {
    const { isExpanded, isMobileOpen, setIsExpanded, setIsMobileOpen, setIsOverlay } = useSidebar();
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleToggle = () => {
        if (isDesktop) {
            setIsExpanded((prev) => !prev);
        } else {
            setIsMobileOpen((prev) => !prev);
            setIsOverlay((prev) => !prev);
        }
    };

    return (
       
        <header className="relative h-16 w-full shrink-0 flex items-center justify-between px-4 bg-white border-b border-indigo-50 z-50">
            {/* ── Left ── */}
            <div className="flex items-center gap-3">
                <button
                    onClick={handleToggle}
                    aria-label="Toggle Sidebar"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200 text-indigo-500
                        hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200 cursor-pointer shrink-0"
                >
                    {isExpanded || isMobileOpen
                        ? <IconLayoutSidebarLeftCollapse size={18} />
                        : <IconLayoutSidebarLeftExpand size={18} />
                    }
                </button>

                {/* <span className="hidden sm:block text-sm font-medium text-gray-700">
                    Welcome back, Admin
                </span> */}

                <div className="relative hidden md:block">
                    <input
                        type="search"
                        className="w-64 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400
                            outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
                        placeholder="Search…"
                    />
                    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-gray-100 px-1 py-0.5 text-[10px] font-medium text-gray-500 select-none">
                        Ctrl+K
                    </span>
                </div>

                {/* Mobile logo */}
                <Link
                    href="/"
                    onClick={() => { setIsMobileOpen(false); setIsOverlay(false); }}
                    className="block lg:hidden"
                >
                    <Image src="/images/logo/main.png" alt="Logo" width={100} height={32} priority />
                </Link>
            </div>

            {/* ── Right ── */}
            <div className="flex items-center gap-2">
                <NotificationDropdown />
                <UserDropdown />
            </div>
        </header>
    );
}
