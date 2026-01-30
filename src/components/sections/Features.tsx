"use client"

import { motion } from "framer-motion"
import { Target, Shield, Layers, ArrowRight } from "lucide-react"

const features = [
    {
        title: "Customer Focused",
        description: "Build relationships that last with our integrated CRM tools designed for HR teams.",
        icon: Target,
    },
    {
        title: "Data Protection",
        description: "Bank-grade security ensures your employee data stays safe and compliant with global regulations.",
        icon: Shield,
    },
    {
        title: "Adaptability",
        description: "Flexible workflows that scale with your team, from startup to enterprise level.",
        icon: Layers,
    },
]

export function Features() {
    return (
        <section id="features" className="py-24 bg-black relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Enhance team performance
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        Everything you need to manage your workforce effectively in one unified interface.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="glass p-8 rounded-2xl group hover:bg-white/5 transition-colors"
                        >
                            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="text-[#d4ff00]" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {feature.description}
                            </p>
                            <a href="#" className="inline-flex items-center text-[#d4ff00] hover:text-[#c3f73a] font-medium group-hover:translate-x-1 transition-transform">
                                LEARN MORE <ArrowRight className="ml-2 w-4 h-4" />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
