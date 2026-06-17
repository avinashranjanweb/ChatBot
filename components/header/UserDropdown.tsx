"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    IconUser,
    IconSettings,
    IconLogout,
    IconChevronDown,
    IconShieldLock,
    IconLifebuoy,
} from "@tabler/icons-react";

/* ─── Mock user ──────────────────────────────────────────────────────────── */

const USER = {
    name: "Admin User",
    email: "admin@aichatbot.com",
    role: "Administrator",
    initials: "AU",
};

/* ─── Menu items ─────────────────────────────────────────────────────────── */

const MENU = [
    { icon: IconUser,        label: "My Profile",    href: "/profile" },
    { icon: IconSettings,    label: "Settings",      href: "/config/settings" },
    { icon: IconShieldLock,  label: "Security",      href: "/config/role" },
    { icon: IconLifebuoy,    label: "Help & Support", href: "/help" },
];

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function UserDropdown() {
    const [open, setOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    /* Close on outside click */
    useEffect(() => {
        function onDown(e: MouseEvent) {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, []);

    const handleLogout = () => {
        setOpen(false);
        router.push("/login");
    };

    return (
        <div ref={wrapRef} className="relative">
            {/* Trigger */}
            <button
                onClick={() => setOpen((v) => !v)}
                aria-label="User menu"
                aria-expanded={open}
                className="flex items-center gap-2 rounded-lg bg-gray-100 pl-1.5 pr-2.5 py-1.5
                    hover:bg-indigo-50 transition-all duration-200 cursor-pointer"
            >
                <Avatar size="sm" />
                <span className="hidden md:block text-sm font-medium text-gray-800 leading-none">
                    {USER.name}
                </span>
                <IconChevronDown
                    size={14}
                    className={`hidden md:block text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            {/* Panel */}
            {open && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-gray-100 bg-white shadow-xl shadow-gray-200/70 z-50">

                    {/* User card */}
                    <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100">
                        <Avatar size="lg" />
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">{USER.name}</p>
                            <p className="text-xs text-gray-500 truncate mt-0.5">{USER.email}</p>
                            <span className="inline-flex items-center mt-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">
                                {USER.role}
                            </span>
                        </div>
                    </div>

                    {/* Navigation items */}
                    <nav className="py-1">
                        {MENU.map(({ icon: Icon, label, href }) => (
                            <Link
                                key={label}
                                href={href}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700
                                    hover:bg-indigo-50 hover:text-indigo-600 transition-colors group"
                            >
                                <Icon
                                    size={16}
                                    className="shrink-0 text-gray-400 group-hover:text-indigo-500 transition-colors"
                                />
                                {label}
                            </Link>
                        ))}
                    </nav>

                    {/* Divider + Sign out */}
                    <div className="border-t border-gray-100 py-1">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600
                                hover:bg-red-50 transition-colors cursor-pointer group"
                        >
                            <IconLogout
                                size={16}
                                className="shrink-0 text-red-400 group-hover:text-red-600 transition-colors"
                            />
                            Sign out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ─── Shared avatar sub-component ────────────────────────────────────────── */

function Avatar({ size }: { size: "sm" | "lg" }) {
    const dim = size === "sm" ? "h-7 w-7 text-xs" : "h-10 w-10 text-sm";
    return (
        <div className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-indigo-600 font-bold text-white`}>
            {USER.initials}
        </div>
    );
}
