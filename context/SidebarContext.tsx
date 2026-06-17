"use client";

import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react";

export type SidebarTab = "dashboard" | "website";

interface SidebarContextType {
    isExpanded: boolean,
    setIsExpanded: Dispatch<SetStateAction<boolean>>,
    isMobileOpen: boolean,
    setIsMobileOpen: Dispatch<SetStateAction<boolean>>,
    isOverlay: boolean,
    setIsOverlay: Dispatch<SetStateAction<boolean>>,
    activeTab: SidebarTab,
    setActiveTab: Dispatch<SetStateAction<SidebarTab>>,
};

const SidebarContext = createContext<SidebarContextType | undefined>(
    undefined
);

interface SidebarProviderProps {
    children: ReactNode
}


export const SidebarProvider = ({ children, }: SidebarProviderProps) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isOverlay, setIsOverlay] = useState(false);
    const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");

    return (
        <SidebarContext.Provider
            value={{
                isExpanded,
                setIsExpanded,
                isMobileOpen,
                setIsMobileOpen,
                isOverlay,
                setIsOverlay,
                activeTab,
                setActiveTab,
            }}
        >
            {children}
        </SidebarContext.Provider>
    );
};

export const useSidebar = () => {
    const context = useContext(SidebarContext);

    if (context === undefined) {
        throw new Error("useSidebar must be used inside SidebarProvider");
    }
    return context;
};
