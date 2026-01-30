"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis } from "recharts"
import { Users, DollarSign, FileText, CheckSquare, Send, Paperclip, MoreHorizontal, MessageSquare } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// --- sub-components for modules ---

const PayrollModule = () => {
    const data = [
        { name: 'Mon', value: 4000 },
        { name: 'Tue', value: 3000 },
        { name: 'Wed', value: 5000 },
        { name: 'Thu', value: 2780 },
        { name: 'Fri', value: 1890 },
        { name: 'Sat', value: 2390 },
        { name: 'Sun', value: 3490 },
    ]

    return (
        <div className="h-full p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <p className="text-sm text-gray-400">Total Payroll</p>
                    <h4 className="text-2xl font-bold text-white">$16,678.32</h4>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-400">Next Payout</p>
                    <h4 className="text-xl font-bold text-[#d4ff00]">Oct 30</h4>
                </div>
            </div>

            <div className="h-[150px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#d4ff00"
                            strokeWidth={3}
                            dot={{ fill: '#d4ff00', strokeWidth: 0, r: 4 }}
                            activeDot={{ r: 6, fill: '#fff' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-gray-900 bg-gray-700 flex items-center justify-center text-xs text-white">
                            {i}
                        </div>
                    ))}
                </div>
                <Button variant="outline" size="sm" className="text-xs border-gray-700 text-gray-300 hover:text-white">
                    View Report
                </Button>
            </div>
        </div>
    )
}

const TeamModule = () => {
    return (
        <div className="h-full p-6 relative overflow-hidden">
            <h4 className="text-lg font-semibold text-white mb-4">Team Hub</h4>
            <div className="flex gap-4">
                <div className="w-1/3 space-y-3">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white/5 p-2 rounded-lg flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20" />
                            <div className="h-2 w-12 bg-gray-700 rounded" />
                        </div>
                    ))}
                </div>
                <div className="flex-1 bg-white/5 rounded-xl p-3 border border-white/10 flex flex-col">
                    <div className="flex-1 space-y-2 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                        <div className="bg-gray-800 p-2 rounded-lg rounded-tl-none w-3/4 ml-auto text-xs text-gray-300">
                            Project deadline updated to Friday.
                        </div>
                        <div className="bg-[#d4ff00]/10 p-2 rounded-lg rounded-tr-none w-3/4 mr-auto text-xs text-[#d4ff00]">
                            Got it, team is on it!
                        </div>
                    </div>
                    <div className="mt-2 relative">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="w-full bg-black/50 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4ff00]/50"
                        />
                        <div className="absolute right-2 top-1.5 w-1.5 h-1.5 bg-[#d4ff00] rounded-full animate-pulse" />
                    </div>
                </div>
            </div>
        </div>
    )
}

const HiringModule = () => {
    return (
        <div className="h-full p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-semibold text-white">Candidates</h4>
                <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full">12 New</span>
            </div>
            <div className="space-y-3 flex-1 overflow-hidden">
                {["Sarah J.", "Mike T.", "Emma W."].map((name, i) => (
                    <div key={i} className={cn(
                        "p-3 rounded-lg flex items-center justify-between group cursor-pointer transition-colors",
                        i === 0 ? "bg-gradient-to-r from-blue-600/20 to-blue-400/10 border border-blue-500/30" : "bg-white/5 hover:bg-white/10"
                    )}>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-700 text-xs flex items-center justify-center text-white font-medium">
                                {name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm text-white font-medium">{name}</p>
                                <p className="text-xs text-gray-400">Product Designer</p>
                            </div>
                        </div>
                        {i === 0 && <Paperclip size={14} className="text-blue-400" />}
                    </div>
                ))}
            </div>
            <div className="mt-4 border-2 border-dashed border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center text-center">
                <p className="text-xs text-gray-500">Drop resume here</p>
            </div>
        </div>
    )
}

const OnboardingModule = () => {
    const [step, setStep] = React.useState(0)

    React.useEffect(() => {
        const timer = setInterval(() => {
            setStep(prev => (prev + 1) % 4)
        }, 2000)
        return () => clearInterval(timer)
    }, [])

    const tasks = ["Account Setup", "Team Intro", "Policy Review", "First Project"]

    return (
        <div className="h-full p-6">
            <h4 className="text-lg font-semibold text-white mb-6">Onboarding Progress</h4>
            <div className="space-y-4">
                {tasks.map((task, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className={cn(
                            "w-5 h-5 rounded-full flex items-center justify-center border transition-colors duration-500",
                            i < step ? "bg-[#d4ff00] border-[#d4ff00]" : "border-gray-600"
                        )}>
                            {i < step && <CheckSquare size={12} className="text-black" />}
                        </div>
                        <p className={cn(
                            "text-sm transition-colors duration-500",
                            i < step ? "text-white line-through opacity-50" : "text-gray-300"
                        )}>{task}</p>
                    </div>
                ))}
            </div>
            <Button className="w-full mt-6 bg-white/10 hover:bg-white/20 text-white">
                View Checklist
            </Button>
        </div>
    )
}

// --- Main Component ---

export function PlatformShowcase() {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            All-in-one HR platform
                        </h2>
                        <p className="text-gray-400 text-lg">
                            Manage your entire employee lifecycle from a single, intuitive dashboard.
                        </p>
                    </div>
                    <Button variant="neon" className="group">
                        Explore more <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass rounded-2xl h-[350px] overflow-hidden border border-white/5"
                    >
                        <PayrollModule />
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass rounded-2xl h-[350px] overflow-hidden border border-white/5"
                    >
                        <TeamModule />
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass rounded-2xl h-[350px] overflow-hidden border border-white/5"
                    >
                        <HiringModule />
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass rounded-2xl h-[350px] overflow-hidden border border-white/5"
                    >
                        <OnboardingModule />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
