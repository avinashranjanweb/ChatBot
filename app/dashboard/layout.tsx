"use client";

import { useEffect } from "react";
import AppHeader from "@/components/shared/AppHeader";
import AppSidebar from "@/components/shared/AppSidebar";
import AppFooter from "@/components/shared/AppFooter";
import { useSidebar } from "@/context/SidebarContext";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { isExpanded, setIsMobileOpen, setIsOverlay } = useSidebar();

    // When this layout mounts or remounts (e.g. after browser Back from the
    // 404 page), ensure any stale mobile-overlay state from SidebarContext
    // is cleared immediately — before the first paint — so the overlay div
    // in AppSidebar never blocks pointer events.
    useEffect(() => {
        setIsMobileOpen(false);
        setIsOverlay(false);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <AppSidebar />
            <div
                className={`flex flex-col flex-1 min-w-0 transition-all duration-300
                    ${isExpanded ? "lg:ml-60" : "lg:ml-17.5"}`}
            >
                <AppHeader />

                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>

                <AppFooter />
            </div>
        </div>
    );
}
