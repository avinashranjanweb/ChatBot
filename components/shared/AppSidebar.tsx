"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Tooltip } from "@/components/ui/tooltip";

import {
    IconLayoutDashboard,
    IconRobot,
    IconTrendingUp,
    IconSend,
    IconWallet,
    IconUserCog,
    IconNews,
    IconUsers,
    IconBuildingStore,
    IconSettings,
    IconChevronDown,
    IconPointFilled,
    IconCodeAi,
    IconWorld,
    IconFileText,
    IconPhoto,
    IconSearch,
    IconChartBar,
} from "@tabler/icons-react";
import { useSidebar } from "@/context/SidebarContext";

/* ─── Types ──────────────────────────────────────────────────────────────── */

type SubItem = { name: string; path: string };
type MenuItem = {
    icon: React.ElementType;
    name: string;
    path?: string;
    hasSubmenu?: boolean;
    submenuKey?: string;
    submenu?: SubItem[];
};
type Section = { label: string; items: MenuItem[] };

/* ─── Menu data ──────────────────────────────────────────────────────────── */

const sections: Section[] = [
    {
        label: "Overview",
        items: [
            { icon: IconLayoutDashboard, name: "Dashboard", path: "/dashboard" },
            { icon: IconRobot, name: "Bots", path: "/bots" },
            { icon: IconTrendingUp, name: "Testing-1", path: "/bot-analytics" },
            { icon: IconTrendingUp, name: "Testing-2", path: "/call-bot-cdr" },
            { icon: IconTrendingUp, name: "Testing-3", path: "/app-voice-sdr" },
        ],
    },
    {
        label: "Operations",
        items: [

            { icon: IconSend, name: "Menu-1", path: "/campaign" },
            { icon: IconSend, name: "Menu-2", path: "/campaign" },
            { icon: IconWallet, name: "Menu-3", path: "/wallet" },
        ],
    },
    {
        label: "Account",
        items: [
            { icon: IconUserCog, name: "Menu-1", path: "/plan-service" },
            { icon: IconNews, name: "Menu-2", path: "/invoice" },
            { icon: IconUsers, name: "Menu-3", path: "/user-management" },
        ],
    },
    {
        label: "Store",
        items: [
            {
                icon: IconBuildingStore,
                name: "Marketplace",
                hasSubmenu: true,
                submenuKey: "marketplace",
                submenu: [
                    { name: "Phone Number", path: "/marketplace/phone-number" },
                    { name: "Script", path: "/marketplace/sample-script" },
                    { name: "Voice ID", path: "/marketplace/voice-id" },
                ],
            },
        ],
    },
    {
        label: "Settings",
        items: [
            {
                icon: IconSettings,
                name: "Configuration",
                hasSubmenu: true,
                submenuKey: "config",
                submenu: [
                    { name: "Tag Management", path: "/config/tag" },
                    { name: "Skill Management", path: "/config/skills" },
                    { name: "Role Management", path: "/config/role" },
                    { name: "Settings", path: "/config/settings" },
                ],
            },
        ],
    },
];

/* ─── Website──────────────────────────── */


const websiteSections: Section[] = [
    {
        label: "Content",
        items: [
            { icon: IconFileText, name: "Pages", path: "/website/pages" },
            { icon: IconNews, name: "Blog", path: "/website/blog" },
            { icon: IconPhoto, name: "Media", path: "/website/media" },
        ],
    },
    {
        label: "Growth",
        items: [
            { icon: IconSearch, name: "SEO", path: "/website/seo" },
            { icon: IconChartBar, name: "Analytics", path: "/website/analytics" },
        ],
    },
];

const TABS = [
    { key: "dashboard" as const, label: "Portal", Icon: IconLayoutDashboard },
    { key: "website" as const, label: "Website", Icon: IconWorld },
];

/* ─── Style tokens ───────────────────────────────────────────────────────── */

const itemBase =
    "flex items-center gap-3 rounded-lg border text-sm font-medium transition-all duration-150 cursor-pointer w-full";
const itemActive = "bg-indigo-50 border-indigo-200 text-indigo-600";
const itemIdle = "border-transparent text-gray-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600";

const subBase =
    "flex items-center gap-2 rounded-md border text-sm transition-all duration-150 w-full px-3 py-1.5";
const subActive = "bg-indigo-50 border-indigo-200 text-indigo-600 font-medium";
const subIdle = "border-transparent text-gray-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600";

/* ─── AppSidebar ─────────────────────────────────────────────────────────── */

export default function AppSidebar() {
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
    const pathname = usePathname();

    const { isExpanded, isMobileOpen, setIsMobileOpen, isOverlay, setIsOverlay, activeTab, setActiveTab } = useSidebar();

    const show = isExpanded || isMobileOpen;

    useEffect(() => {
        // Reset mobile overlay state on every route change so it can never
        // survive a layout remount (e.g. after browser-history Back from a 404).
        setIsMobileOpen(false);
        setIsOverlay(false);

        // Auto-open the submenu whose path matches the current route.
        sections.forEach((section) =>
            section.items.forEach((item) => {
                if (item.hasSubmenu && item.submenu?.some((s) => pathname.startsWith(s.path))) {
                    setOpenSubmenu(item.submenuKey ?? null);
                }
            })
        );
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (typeof window === "undefined") return;
        document.body.classList.toggle("sidebar-mobile-open", isMobileOpen);
        return () => document.body.classList.remove("sidebar-mobile-open");
    }, [isMobileOpen]);

    const toggleSubmenu = (key: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenSubmenu((prev) => (prev === key ? null : key));
    };

    const closeMobile = () => {
        if (typeof window !== "undefined" && window.innerWidth < 1024 && isMobileOpen) {
            setIsMobileOpen(false);
            setIsOverlay(false);
        }
    };

    return (
        <>
            {isOverlay && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                    onClick={closeMobile}
                />
            )}

            <aside
                className={`fixed top-0 left-0 z-50 h-screen flex flex-col
                    bg-white border-r border-gray-100
                    transition-all duration-300 ease-in-out
                    ${show ? "w-60" : "w-17.5"}
                    ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0`}
            >
                {/* Logo bar */}
                <Tooltip label="AI ChatBot" enabled={!show}>
                    <div
                        className={`h-16 shrink-0 flex items-center border-b border-gray-100 px-4
                            ${show ? "justify-start" : "justify-center"}`}
                    >
                        <Link href="/" className="flex items-center gap-3 min-w-0">
                            <IconCodeAi />

                            {show && (
                                <span className="text-sm font-semibold text-gray-900 truncate">
                                    AI ChatBot
                                </span>
                            )}
                        </Link>
                    </div>
                </Tooltip>

                {/* Tab switcher */}
                <div className={`flex gap-1 px-2 pt-2.5 pb-2.5 border-b border-gray-100 shrink-0 ${!show ? "justify-center" : ""}`}>
                    {TABS.map(({ key, label, Icon }) => (
                        <Tooltip
                            key={key}
                            label={label}
                            enabled={!show}
                            wrapperClass="relative"
                        >
                            <button
                                onClick={() => setActiveTab(key)}
                                className={`rounded-lg font-semibold text-xs transition-all duration-150 cursor-pointer
                                    ${show
                                        ? `flex-1 py-1.5 text-center ${activeTab === key ? "bg-indigo-600 text-white shadow-sm" : "text-gray-500 hover:bg-indigo-50 hover:text-indigo-600"}`
                                        : `h-7 w-7 flex items-center justify-center ${activeTab === key ? "bg-indigo-100 text-indigo-600" : "text-gray-400 hover:bg-indigo-50 hover:text-indigo-600"}`
                                    }`}
                            >
                                {show ? label : <Icon size={15} />}
                            </button>
                        </Tooltip>
                    ))}
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar py-4 px-2 space-y-4">
                    {(activeTab === "dashboard" ? sections : websiteSections).map((section, si) => (
                        <div key={section.label}>
                            {show ? (
                                <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400 select-none">
                                    {section.label}
                                </p>
                            ) : (
                                si > 0 && <hr className="border-gray-100 mb-2" />
                            )}

                            <ul className="space-y-0.5">
                                {section.items.map((item) => {
                                    const Icon = item.icon;
                                    const isActive =
                                        item.path === pathname ||
                                        item.submenu?.some((s) => pathname === s.path);
                                    const isOpen = openSubmenu === item.submenuKey && show;

                                    return (
                                        <li key={item.name}>
                                            {!item.hasSubmenu ? (
                                                <Tooltip label={item.name} enabled={!show}>
                                                    <Link
                                                        href={item.path ?? "#"}
                                                        onClick={() => { closeMobile(); setOpenSubmenu(null); }}
                                                        className={`${itemBase} px-3 py-2
                                                            ${show ? "" : "justify-center"}
                                                            ${isActive ? itemActive : itemIdle}`}
                                                    >
                                                        <Icon size={18} className="shrink-0" />
                                                        {show && <span className="truncate">{item.name}</span>}
                                                    </Link>
                                                </Tooltip>
                                            ) : (
                                                <>
                                                    <Tooltip label={item.name} enabled={!show}>
                                                        <button
                                                            type="button"
                                                            onClick={(e) => toggleSubmenu(item.submenuKey!, e)}
                                                            className={`${itemBase} px-3 py-2
                                                                ${show ? "" : "justify-center"}
                                                                ${isActive ? itemActive : itemIdle}`}
                                                        >
                                                            <Icon size={18} className="shrink-0" />
                                                            {show && (
                                                                <>
                                                                    <span className="flex-1 text-left truncate">{item.name}</span>
                                                                    <IconChevronDown
                                                                        size={14}
                                                                        className={`shrink-0 text-gray-400 transition-transform duration-200
                                                                            ${isOpen ? "rotate-180" : ""}`}
                                                                    />
                                                                </>
                                                            )}
                                                        </button>
                                                    </Tooltip>

                                                    {isOpen && (
                                                        <ul className="mt-0.5 ml-4 pl-3 border-l border-indigo-100 space-y-0.5">
                                                            {item.submenu!.map((sub) => (
                                                                <li key={sub.name}>
                                                                    <Link
                                                                        href={sub.path}
                                                                        onClick={closeMobile}
                                                                        className={`${subBase}
                                                                            ${pathname === sub.path ? subActive : subIdle}`}
                                                                    >
                                                                        <IconPointFilled size={6} className="shrink-0 text-indigo-300" />
                                                                        <span className="truncate">{sub.name}</span>
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}
