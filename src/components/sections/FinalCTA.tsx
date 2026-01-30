"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export function FinalCTA() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [0, -50])

    return (
        <section ref={ref} className="py-32 relative overflow-hidden bg-black flex items-center justify-center">
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-green-900/20 to-gray-900 opacity-50"
            />
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Enable team excellence,<br /> fuel business growth
                    </h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                        Join 15,000+ companies using HRuvia to build world-class teams. Start your 14-day free trial today.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="neon" size="lg" className="h-14 px-8 text-lg rounded-full">
                            Start Free Trial
                        </Button>
                        <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full text-white border-white/20 hover:bg-white/10 bg-transparent">
                            Schedule Demo <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>

                    <p className="mt-8 text-sm text-gray-500">
                        No credit card required · Cancel anytime · 24/7 Support
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
