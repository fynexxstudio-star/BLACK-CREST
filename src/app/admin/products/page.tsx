"use client";
import React from "react";
import Image from "next/image";
import { Plus, Search, Filter, Edit3, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminProductsPage() {
    return (
        <div className="space-y-12">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-silver tracking-[0.3em] uppercase text-xs font-bold">Inventory Management</h1>
                    <h2 className="text-4xl font-display font-bold tracking-tight uppercase">Products</h2>
                </div>
                <button className="bg-white text-black px-8 py-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-silver transition-all flex items-center gap-4">
                    <Plus size={16} />
                    ADD NEW PIECE
                </button>
            </div>

            <div className="flex justify-between items-center py-6 border-y border-white/5">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                    <input
                        type="text"
                        placeholder="SEARCH PIECES..."
                        className="w-full bg-neutral-900 border border-white/10 py-3 pl-12 pr-4 text-[10px] tracking-widest uppercase focus:outline-none focus:border-white transition-colors"
                    />
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 border border-white/10 px-6 py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-white/5">
                        <Filter size={14} />
                        FILTER
                    </button>
                </div>
            </div>

            <div className="bg-neutral-900 border border-white/5 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#0a0a0a] border-b border-white/5">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Piece</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Category</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Stock</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500">Price</th>
                            <th className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-neutral-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { name: "Midnight Edition Blazer", category: "Suits", stock: 12, price: "$1,850", img: "/images/midnight.png" },
                            { name: "Platinum Silk Tie", category: "Accessories", stock: 42, price: "$295", img: "/images/silverline.png" },
                            { name: "Leather Briefcase", stock: 8, category: "Leather", price: "$2,400", img: "/images/hero.png" },
                        ].map((product) => (
                            <tr key={product.name} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-6 flex items-center gap-4">
                                    <div className="w-12 aspect-square relative bg-black border border-white/10 overflow-hidden">
                                        <Image src={product.img} alt={product.name} fill className="object-cover" />
                                    </div>
                                    <span className="text-xs font-bold tracking-widest uppercase text-white">{product.name}</span>
                                </td>
                                <td className="px-6 py-6 text-[10px] font-bold tracking-widest uppercase text-neutral-500">{product.category}</td>
                                <td className="px-6 py-6">
                                    <span className={cn(
                                        "text-[10px] font-bold tracking-widest uppercase px-3 py-1 border",
                                        product.stock < 10 ? "text-red-500 border-red-500/20" : "text-green-500 border-green-500/20"
                                    )}>
                                        {product.stock} IN STOCK
                                    </span>
                                </td>
                                <td className="px-6 py-6 text-xs text-white font-display">{product.price}</td>
                                <td className="px-6 py-6 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-neutral-400 hover:text-white transition-colors"><Edit3 size={16} /></button>
                                        <button className="p-2 hover:text-red-500 text-neutral-600 transition-colors"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

