"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    IconBell,
    IconBellRinging,
    IconCheck,
    IconCircleCheck,
    IconInfoCircle,
    IconAlertTriangle,
    IconCircleX,
} from "@tabler/icons-react";

/* ─── Types ──────────────────────────────────────────────────────────────── */

type NType = "info" | "success" | "warning" | "error";

type Notification = {
    id: number;
    type: NType;
    title: string;
    message: string;
    time: string;
    read: boolean;
};

/* ─── Mock data ──────────────────────────────────────────────────────────── */

const INITIAL: Notification[] = [
    {
        id: 1,
        type: "success",
        title: "Bot Created Successfully",
        message: "Your AI bot 'SalesBot Pro' has been created and is ready to use.",
        time: "2 min ago",
        read: false,
    },
    {
        id: 2,
        type: "info",
        title: "Campaign Scheduled",
        message: "Email campaign 'Q4 Outreach' is scheduled to run at 9:00 AM.",
        time: "1 hour ago",
        read: false,
    },
    {
        id: 3,
        type: "warning",
        title: "Wallet Balance Low",
        message: "Your balance is below $10. Top up to avoid service interruption.",
        time: "3 hours ago",
        read: false,
    },
    {
        id: 4,
        type: "error",
        title: "Bot Connection Failed",
        message: "VoiceBot #3 lost connection. Auto-reconnect in progress.",
        time: "5 hours ago",
        read: true,
    },
    {
        id: 5,
        type: "info",
        title: "New User Joined",
        message: "john.doe@example.com has joined your workspace.",
        time: "Yesterday",
        read: true,
    },
];

/* ─── Per-type visual config ─────────────────────────────────────────────── */

const TYPE_CONFIG: Record<NType, {
    Icon: React.ElementType;
    iconCls: string;
    bgCls: string;
}> = {
    success: { Icon: IconCircleCheck,  iconCls: "text-emerald-500", bgCls: "bg-emerald-50" },
    info:    { Icon: IconInfoCircle,   iconCls: "text-indigo-500",  bgCls: "bg-indigo-50"  },
    warning: { Icon: IconAlertTriangle,iconCls: "text-amber-500",   bgCls: "bg-amber-50"   },
    error:   { Icon: IconCircleX,      iconCls: "text-red-500",     bgCls: "bg-red-50"     },
};

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function NotificationDropdown() {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<Notification[]>(INITIAL);
    const wrapRef = useRef<HTMLDivElement>(null);

    const unread = items.filter((n) => !n.read).length;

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

    const markAll = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    const markOne = (id: number) =>
        setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

    return (
        <div ref={wrapRef} className="relative">
            {/* Trigger */}
            <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Notifications"
                aria-expanded={open}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-500
                    hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200 cursor-pointer"
            >
                {open ? <IconBellRinging size={18} /> : <IconBell size={18} />}

                {unread > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white leading-none">
                        {unread > 9 ? "9+" : unread}
                    </span>
                )}
            </button>

            {/* Panel */}
            {open && (
                <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-gray-100 bg-white shadow-xl shadow-gray-200/70 z-50">
                    {/* Header row */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900">Notifications</span>
                            {unread > 0 && (
                                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">
                                    {unread} new
                                </span>
                            )}
                        </div>

                        {unread > 0 && (
                            <button
                                onClick={markAll}
                                className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
                            >
                                <IconCheck size={12} />
                                Mark all read
                            </button>
                        )}
                    </div>

                    {/* List */}
                    <ul className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                        {items.map((n) => {
                            const { Icon, iconCls, bgCls } = TYPE_CONFIG[n.type];
                            return (
                                <li
                                    key={n.id}
                                    onClick={() => markOne(n.id)}
                                    className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors
                                        ${!n.read ? "bg-indigo-50/50 hover:bg-indigo-50" : "hover:bg-gray-50"}`}
                                >
                                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${bgCls}`}>
                                        <Icon size={16} className={iconCls} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <p className={`text-sm leading-snug truncate
                                                ${!n.read ? "font-semibold text-gray-900" : "font-medium text-gray-700"}`}>
                                                {n.title}
                                            </p>
                                            {!n.read && (
                                                <span className="mt-1 shrink-0 h-2 w-2 rounded-full bg-indigo-500" />
                                            )}
                                        </div>
                                        <p className="mt-0.5 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                                            {n.message}
                                        </p>
                                        <p className="mt-1 text-[11px] text-gray-400">{n.time}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Footer */}
                    <div className="border-t border-gray-100 px-4 py-2.5">
                        <Link
                            href="/notifications"
                            onClick={() => setOpen(false)}
                            className="block w-full text-center text-xs font-medium text-indigo-600 hover:text-indigo-700 py-1 transition-colors"
                        >
                            View all notifications →
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
