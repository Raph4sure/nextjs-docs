import { ReactNode } from "react";

export default function DashboardLayout({
    children,
    stats,
}: {
    children: ReactNode;
    stats: ReactNode;
}) {
    return (
        <div className="flex">
            <aside className="w-64">Dashboard Sidebar</aside>
            <main className="flex-1">{children}</main>
            <aside>{stats}</aside>
        </div>
    );
}
