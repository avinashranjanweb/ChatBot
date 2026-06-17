"use client";

import { useSidebar } from "@/context/SidebarContext";

export default function Home() {
    const { activeTab } = useSidebar();

    return (
        <div className="space-y-6">
            {activeTab === "dashboard" ? <DashboardView /> : <WebsiteView />}
        </div>
    );
}

function DashboardView() {
    return (
        <div>
            <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">Overview of your AI ChatBot platform.</p>
        </div>
    );
}

function WebsiteView() {
    return (
        <div>
            <h1 className="text-xl font-semibold text-gray-900">Website</h1>
            <p className="mt-1 text-sm text-gray-500">Manage your website content, blog, and growth tools.</p>
        </div>
    );
}
