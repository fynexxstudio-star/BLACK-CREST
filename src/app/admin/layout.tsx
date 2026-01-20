"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Settings,
    LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();

    const menuItems = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Products", href: "/admin/products", icon: Package },
        { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
        { name: "Users", href: "/admin/users", icon: Users },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-black flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 flex flex-col fixed h-full bg-black z-20">
                <div className="p-8 border-b border-white/5">
                    <Link href="/" className="flex flex-col gap-1 items-center">
                        <span className="text-sm font-display font-bold tracking-[0.3em] uppercase silver-shimmer">BLACK CREST</span>
                        <span className="text-[8px] tracking-[0.3em] uppercase text-neutral-600 font-bold">Admin Panel</span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-4 px-4 py-3 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 group",
                                pathname === item.href
                                    ? "bg-white text-black"
                                    : "text-neutral-500 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <item.icon size={16} strokeWidth={pathname === item.href ? 2 : 1} />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button className="flex items-center gap-4 px-4 py-3 text-[10px] font-bold tracking-widest uppercase text-neutral-600 hover:text-white transition-colors w-full">
                        <LogOut size={16} strokeWidth={1} />
                        SIGN OUT
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-12 bg-[#050505]">
                <div className="max-w-7xl mx-auto space-y-12">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
