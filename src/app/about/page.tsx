"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const Page = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="pt-32 pb-32 bg-background min-h-screen">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-12">
            {/* Back to Home */}
            <div className="flex justify-start mb-12 relative z-10">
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
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <h1 className="text-silver tracking-[0.5em] uppercase text-[10px] font-bold">{subtitle}</h1>
                <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight uppercase leading-tight">{title}</h2>
                <div className="w-24 h-[1px] bg-silver mx-auto opacity-30 my-12" />
                <p className="text-neutral-500 text-lg md:text-xl font-light italic leading-relaxed max-w-2xl mx-auto">
                    A story of precision, elegance, and the relentless pursuit of excellence.
                    Established to redefine the executive lifestyle.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left pt-20 border-t border-white/5">
                <div className="space-y-6">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-white">The Vision</h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                        BLACK CREST was born from the desire to bridge the gap between high-performance engineering and haute couture.
                        Every piece we create is a masterpiece of design, materials, and execution.
                    </p>
                </div>
                <div className="space-y-6">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-white">Craftsmanship</h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                        Our materials are sourced from the same mills that supply the world&apos;s most prestigious luxury houses.
                        Each stitch is inspected with microscopic precision.
                    </p>
                </div>
            </div>
        </div>
    </div>
);

export default function AboutPage() {
    return <Page title="OUR LEGACY" subtitle="SINCE 2026" />;
}
