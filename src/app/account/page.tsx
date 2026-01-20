"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Package, MapPin, Settings, LogOut, ChevronRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState("Overview");

    const tabs = [
        { name: "Overview", icon: User },
        { name: "Order History", icon: Package },
        { name: "Addresses", icon: MapPin },
        { name: "Settings", icon: Settings },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "Overview":
                return (
                    <div className="space-y-12">
                        <section className="bg-neutral-900/50 border border-white/5 p-12 space-y-8">
                            <div className="flex items-center gap-8 pb-8 border-b border-white/5">
                                <div className="w-20 h-20 bg-neutral-800 border border-white/10 flex items-center justify-center text-silver text-2xl font-display">
                                    BC
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-display font-bold tracking-tight uppercase">ALEXANDER PIERCE</h3>
                                    <p className="text-neutral-500 text-xs italic">EXECUTIVE MEMBER SINCE JAN 2026</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-2">
                                    <p className="text-[8px] font-bold tracking-widest uppercase text-neutral-600">EMAIL ADDRESS</p>
                                    <p className="text-sm font-light text-white">ALEXANDER@BLACKCREST.COM</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[8px] font-bold tracking-widest uppercase text-neutral-600">PHONE NUMBER</p>
                                    <p className="text-sm font-light text-white italic">+44 7946 095812</p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h3 className="text-[10px] font-bold tracking-widest uppercase pb-4 border-b border-white/5">RECENT ACTIVITY</h3>
                            <div className="py-12 text-center border border-dashed border-white/10">
                                <p className="text-neutral-500 italic text-sm">Your most recent acquisitions will follow shortly.</p>
                            </div>
                        </section>
                    </div>
                );
            case "Order History":
                return (
                    <section className="bg-neutral-900/50 border border-white/5 p-12 space-y-8">
                        <h3 className="text-[10px] font-bold tracking-widest uppercase pb-4 border-b border-white/5">ORDER HISTORY</h3>
                        <div className="py-24 text-center">
                            <Package size={48} className="mx-auto mb-6 text-neutral-800" strokeWidth={1} />
                            <p className="text-neutral-500 italic text-sm text-center">No orders found in your history.</p>
                        </div>
                    </section>
                );
            case "Addresses":
                return (
                    <section className="bg-neutral-900/50 border border-white/5 p-12 space-y-8">
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <h3 className="text-[10px] font-bold tracking-widest uppercase">SAVED ADDRESSES</h3>
                            <button className="text-[10px] font-bold tracking-widest uppercase text-white hover:text-silver transition-colors">ADD NEW ADDRESS</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border border-white/5 p-6 space-y-4">
                                <div className="flex justify-between">
                                    <p className="text-[8px] font-bold tracking-widest uppercase text-neutral-600">DEFAULT ADDRESS</p>
                                    <span className="text-[8px] px-2 py-0.5 bg-neutral-800 text-white font-bold tracking-tighter">PRIMARY</span>
                                </div>
                                <div className="text-sm font-light text-neutral-300 leading-relaxed">
                                    Alexander Pierce<br />
                                    123 Mayfair Terrace<br />
                                    London, W1J 7JZ<br />
                                    United Kingdom
                                </div>
                            </div>
                        </div>
                    </section>
                );
            case "Settings":
                return (
                    <section className="bg-neutral-900/50 border border-white/5 p-12 space-y-8">
                        <h3 className="text-[10px] font-bold tracking-widest uppercase pb-4 border-b border-white/5">ACCOUNT SETTINGS</h3>
                        <div className="max-w-md space-y-8">
                            <div className="space-y-4">
                                <label className="text-[8px] font-bold tracking-widest uppercase text-neutral-600 block">PASSWORD</label>
                                <button className="w-full py-4 border border-white/10 text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all">CHANGE PASSWORD</button>
                            </div>
                            <div className="space-y-4 pt-8 border-t border-white/5">
                                <p className="text-[8px] font-bold tracking-widest uppercase text-neutral-600">EMAIL NOTIFICATIONS</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 border border-white/20 bg-white shadow-[0_0_10px_rgba(255,255,255,0.2)]"></div>
                                    <span className="text-xs text-neutral-400">Receive luxury curation updates</span>
                                </div>
                            </div>
                        </div>
                    </section>
                );
            default:
                return null;
        }
    };

    return (
        <div className="pt-32 pb-32 bg-background min-h-screen">
            <div className="container mx-auto px-6">
                {/* Back to Home */}
                <div className="mb-12 relative z-10">
                    <Link
                        href="/"
                        className="group flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-500 hover:text-white transition-all w-fit"
                    >
                        <motion.div
                            whileHover={{ x: -4 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ArrowLeft size={16} strokeWidth={1.5} />
                        </motion.div>
                        BACK TO HOME
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-white/5 pb-12">
                    <div className="space-y-4">
                        <h1 className="text-silver tracking-[0.5em] uppercase text-[10px] font-bold">Executive Profile</h1>
                        <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight uppercase">MY ACCOUNT</h2>
                    </div>
                    <button className="flex items-center gap-3 text-[10px] font-bold tracking-widest text-neutral-500 hover:text-white transition-colors uppercase">
                        <LogOut size={16} strokeWidth={1} />
                        SIGN OUT
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Sidebar */}
                    <aside className="lg:col-span-3 space-y-6">
                        {tabs.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => setActiveTab(item.name)}
                                className={cn(
                                    "w-full flex items-center justify-between p-4 text-[10px] font-bold tracking-widest uppercase transition-all group",
                                    activeTab === item.name ? "bg-white text-black" : "text-neutral-500 hover:text-white hover:bg-white/5"
                                )}
                            >
                                <span className="flex items-center gap-4">
                                    <item.icon size={16} strokeWidth={1.5} />
                                    {item.name}
                                </span>
                                <ChevronRight size={14} className={cn("opacity-0 group-hover:opacity-100 transition-opacity", activeTab === item.name && "opacity-100")} />
                            </button>
                        ))}
                    </aside>

                    {/* Content */}
                    <div className="lg:col-span-9">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            {renderContent()}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
