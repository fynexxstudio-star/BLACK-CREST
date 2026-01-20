"use client";
import React from "react";
import { Search, Filter, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
    return (
        <div className="space-y-12">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-silver tracking-[0.3em] uppercase text-xs font-bold">Transaction Monitoring</h1>
                    <h2 className="text-4xl font-display font-bold tracking-tight uppercase">Orders</h2>
                </div>
                <button className="border border-white/10 text-white px-8 py-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all flex items-center gap-4">
                    <Download size={16} />
                    EXPORT LEDGER
                </button>
            </div>

            <div className="flex justify-between items-center py-6 border-y border-white/5">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                    <input
                        type="text"
                        placeholder="SEARCH ORDERS..."
                        className="w-full bg-neutral-900 border border-white/10 py-3 pl-12 pr-4 text-[10px] tracking-widest uppercase focus:outline-none focus:border-white transition-colors"
                    />
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 border border-white/10 px-6 py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-white/5">
                        <Filter size={14} />
                        STATUS
                    </button>
                </div>
            </div>

            <div className="bg-neutral-900 border border-white/5 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#0a0a0a] border-b border-white/5">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Order ID</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Customer</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Date</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Status</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500 text-right">Investment</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { id: "#BC-8452", customer: "Alexander Pierce", date: "Jan 11, 2026", status: "PROCESSING", amount: "$3,400" },
                            { id: "#BC-8451", customer: "Elena Rossi", date: "Jan 10, 2026", status: "DELIVERED", amount: "$1,850" },
                            { id: "#BC-8450", customer: "Hiroshi Sato", date: "Jan 10, 2026", status: "SHIPPED", amount: "$2,400" },
                        ].map((order) => (
                            <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                                <td className="px-6 py-6 text-[10px] font-bold tracking-widest uppercase text-white font-display">{order.id}</td>
                                <td className="px-6 py-6 text-xs text-neutral-400 font-light italic">{order.customer}</td>
                                <td className="px-6 py-6 text-[10px] font-bold tracking-widest uppercase text-neutral-500">{order.date}</td>
                                <td className="px-6 py-6">
                                    <span className="text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
                                        <div className={cn("w-1.5 h-1.5 rounded-full", order.status === "DELIVERED" ? "bg-green-500" : "bg-silver")} />
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-6 text-xs font-medium text-white text-right font-display">{order.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

