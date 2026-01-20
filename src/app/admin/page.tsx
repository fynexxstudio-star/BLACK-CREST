"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    ArrowDownRight,
    DollarSign,
    ShoppingBag,
    Users,
    Package
} from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: React.ElementType;
}

const StatCard = ({ title, value, change, isPositive, icon: Icon }: StatCardProps) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-neutral-900 border border-white/5 p-8 space-y-4"
    >
        <div className="flex justify-between items-start">
            <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-silver">
                <Icon size={20} strokeWidth={1} />
            </div>
            <div className={cn(
                "flex items-center text-[10px] font-bold tracking-widest",
                isPositive ? "text-green-500" : "text-red-500"
            )}>
                {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {change}
            </div>
        </div>
        <div className="space-y-1">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500">{title}</p>
            <p className="text-3xl font-display font-medium tracking-tight text-white">{value}</p>
        </div>
    </motion.div>
);

const AdminDashboard = () => {
    return (
        <div className="space-y-12">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-silver tracking-[0.3em] uppercase text-xs font-bold">Executive Overview</h1>
                    <h2 className="text-4xl font-display font-bold tracking-tight uppercase">Dashboard</h2>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-neutral-600 tracking-[0.2em] uppercase font-bold">Today&apos;s Performance</p>
                    <p className="text-sm font-medium text-white italic">January 11, 2026</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$142,500" change="+12.5%" isPositive={true} icon={DollarSign} />
                <StatCard title="Total Orders" value="842" change="+4.2%" isPositive={true} icon={ShoppingBag} />
                <StatCard title="Active Users" value="2,450" change="-1.8%" isPositive={false} icon={Users} />
                <StatCard title="Inventory Items" value="158" change="+8" isPositive={true} icon={Package} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Recent Orders */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex justify-between items-center">
                        <h3 className="text-sm font-bold tracking-widest uppercase">Recent Executive Orders</h3>
                        <button className="text-[10px] font-bold tracking-widest text-neutral-500 hover:text-white transition-colors uppercase">View All</button>
                    </div>

                    <div className="bg-neutral-900 border border-white/5 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#0a0a0a] border-b border-white/5">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Order ID</th>
                                    <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Customer</th>
                                    <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { id: "#BC-8452", name: "Alexander Pierce", status: "Delivered", amount: "$3,400", statusColor: "text-green-500" },
                                    { id: "#BC-8451", name: "Elena Rossi", status: "Processing", amount: "$1,850", statusColor: "text-silver" },
                                    { id: "#BC-8450", name: "Hiroshi Sato", status: "Shipped", amount: "$2,400", statusColor: "text-blue-500" },
                                    { id: "#BC-8449", name: "Marcus Thorne", status: "Cancelled", amount: "$450", statusColor: "text-red-500" },
                                    { id: "#BC-8448", name: "Sophia von Berg", status: "Delivered", amount: "$5,200", statusColor: "text-green-500" },
                                ].map((order) => (
                                    <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                                        <td className="px-6 py-6 text-[10px] font-bold tracking-widest uppercase text-white">{order.id}</td>
                                        <td className="px-6 py-6 text-xs text-neutral-400 font-light italic">{order.name}</td>
                                        <td className="px-6 py-6 text-[10px] font-bold tracking-widest uppercase">
                                            <span className={order.statusColor}>{order.status}</span>
                                        </td>
                                        <td className="px-6 py-6 text-xs font-medium text-white text-right font-display">{order.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / Newsletter */}
                <div className="space-y-8">
                    <h3 className="text-sm font-bold tracking-widest uppercase">Inventory Insights</h3>
                    <div className="bg-neutral-900 border border-white/5 p-8 space-y-8">
                        <div className="space-y-6">
                            {[
                                { name: "Midnight Blazer", stock: "Low Stock: 3", color: "bg-red-500" },
                                { name: "Platinum Silk Tie", stock: "Healthy: 42", color: "bg-green-500" },
                                { name: "Leather Briefcase", stock: "Critical: 1", color: "bg-red-600" },
                            ].map((item) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold tracking-widest uppercase">
                                        <span>{item.name}</span>
                                        <span className="text-neutral-500">{item.stock}</span>
                                    </div>
                                    <div className="h-[2px] w-full bg-white/5">
                                        <div className={cn("h-full", item.color, item.stock.includes("Low") ? "w-1/4" : item.stock.includes("Critical") ? "w-[5%]" : "w-3/4")} />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full border border-white/10 text-[10px] font-bold tracking-widest uppercase py-4 hover:bg-white hover:text-black transition-all">
                            RESTOCK ALERT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
