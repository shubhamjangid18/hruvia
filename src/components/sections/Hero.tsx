"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, CheckCircle2, Users, TrendingUp } from "lucide-react"
import CountUp from "react-countup"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const companyLogos = [
    "Stripe", "HRPP", "Slack", "Twipla", "Socialman", "HRH", "Netflix", "Spotify"
]

export function Hero() {
    const { scrollY } = useScroll()
    const y1 = useTransform(scrollY, [0, 500], [0, 100])
    const y2 = useTransform(scrollY, [0, 500], [0, -100])

    return (
        <section className="relative min-h-screen pt-20 overflow-hidden bg-black selection:bg-[#d4ff00] selection:text-black">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-green-900/20 pointer-events-none" />
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#d4ff00]/10 rounded-full blur-[120px]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-10 md:pt-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
                        >
                            <CheckCircle2 className="w-4 h-4 text-[#d4ff00]" />
                            <span className="text-sm font-medium text-gray-300">#1 Rated HR Platform 2026</span>
                        </motion.div>

                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                            All-in-One Platform for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#d4ff00]">HR & Projects</span>
                        </h1>

                        <p className="text-lg lg:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed">
                            Streamline your workflow, manage teams effectively, and boost productivity with our next-gen platform design for modern businesses.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="neon" size="lg" className="text-lg px-8">
                                Get Started Free
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="glass" size="lg" className="text-lg px-8">
                                View Demo
                            </Button>
                        </div>

                        <div className="mt-12 flex gap-8 items-center text-gray-400">
                            <div>
                                <p className="text-3xl font-bold text-white"><CountUp end={15} suffix="k+" duration={2.5} /></p>
                                <p className="text-sm">Active Users</p>
                            </div>
                            <div className="w-px h-10 bg-gray-800" />
                            <div>
                                <p className="text-3xl font-bold text-white"><CountUp end={98} suffix="%" duration={2.5} /></p>
                                <p className="text-sm">Satisfaction</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Dashboard Visual */}
                    <motion.div
                        style={{ y: y1 }}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="relative"
                    >
                        <div className="relative z-10 bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                            {/* Fake Dashboard Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                </div>
                                <div className="h-2 w-20 bg-gray-700 rounded-full" />
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-start mb-2">
                                        <Users className="text-[#d4ff00]" size={20} />
                                        <span className="text-xs text-green-400">+12%</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">2,420</div>
                                    <div className="text-xs text-gray-400">Total Employees</div>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-start mb-2">
                                        <TrendingUp className="text-blue-400" size={20} />
                                        <span className="text-xs text-green-400">+5%</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">143</div>
                                    <div className="text-xs text-gray-400">Active Projects</div>
                                </div>
                            </div>

                            {/* Activity lines */}
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600" />
                                        <div className="flex-1 space-y-1">
                                            <div className="h-2 w-24 bg-gray-700 rounded-full" />
                                            <div className="h-1.5 w-16 bg-gray-800 rounded-full" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Floating Elements (Parallax) */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute -top-10 -right-10 glass p-4 rounded-xl z-20 hidden lg:block"
                        >
                            <div className="flex items- center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <CheckCircle2 className="text-green-500" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Task Completed</p>
                                    <p className="text-xs text-gray-400">Just now</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Logo Scroll */}
                <div className="mt-24 border-t border-white/10 pt-10 pb-10">
                    <p className="text-center text-sm font-medium text-gray-500 mb-8 uppercase tracking-widest">Trusted by industry leaders</p>
                    <div className="flex overflow-hidden relative group">
                        <div className="flex animate-[infinite-scroll_20s_linear_infinite] group-hover:paused gap-16 items-center">
                            {[...companyLogos, ...companyLogos].map((logo, index) => (
                                <span key={index} className="text-xl font-bold text-gray-500 hover:text-white transition-colors cursor-pointer whitespace-nowrap">
                                    {logo}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
