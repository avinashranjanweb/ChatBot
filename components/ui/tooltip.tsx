"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

export interface TooltipProps {
    label: string;
    children: React.ReactNode;
    enabled?: boolean;
    wrapperClass?: string;
}

export function Tooltip({ label, children, enabled = true, wrapperClass = "relative w-full" }: TooltipProps) {
    const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

    if (!enabled) return <>{children}</>;

    return (
        <div
            className={wrapperClass}
            onMouseEnter={(e) => {
                const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                setPos({ top: r.top + r.height / 2, left: r.right + 10 });
            }}
            onMouseLeave={() => setPos(null)}
        >
            {children}

            {pos && createPortal(
                <div
                    role="tooltip"
                    style={{
                        position: "fixed",
                        top: pos.top,
                        left: pos.left,
                        transform: "translateY(-50%)",
                        zIndex: 9999,
                    }}
                    className="sidebar-tooltip pointer-events-none select-none whitespace-nowrap
                        rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg"
                >
                    <span
                        aria-hidden
                        style={{
                            position: "absolute",
                            top: "50%",
                            right: "100%",
                            transform: "translateY(-50%)",
                            width: 0,
                            height: 0,
                            borderTop: "5px solid transparent",
                            borderBottom: "5px solid transparent",
                            borderRight: "5px solid #111827",
                        }}
                    />
                    {label}
                </div>,
                document.body
            )}
        </div>
    );
}
