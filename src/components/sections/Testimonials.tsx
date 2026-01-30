"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"

import { Quote } from "lucide-react"

const testimonials = [
    {
        quote: "HRuvia has completely transformed how we manage our remote team. The onboarding process is now 100% automated.",
        author: "Sarah Jenks",
        role: "HR Director at TechFlow",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
        logo: "/logos/techflow.svg" // Placeholder, we'll just use text if image fails
    },
    {
        quote: "The analytics features are game-changing. We can finally track employee satisfaction in real-time.",
        author: "Michael Chen",
        role: "CEO at StartUp Inc",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
        quote: "Best investment we made this year. The payroll module alone saved us 20 hours a week.",
        author: "Elena Rodriguez",
        role: "Operations Manager",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d"
    },
    {
        quote: "Finally, an HR platform that employees actually love using. The UI is stunning.",
        author: "David Kim",
        role: "VP of People",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026704d"
    }
]

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-black relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,255,0,0.05),transparent_70%)]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Trusted by startups and <br />global companies
                    </h2>
                </motion.div>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    className="pb-16"
                >
                    {testimonials.map((t, i) => (
                        <SwiperSlide key={i}>
                            <div className="glass p-8 rounded-2xl h-full flex flex-col border border-white/5 hover:border-white/10 transition-colors">
                                <Quote className="text-[#d4ff00] w-8 h-8 mb-6 opacity-50" />
                                <p className="text-lg text-gray-300 mb-8 flex-1 italic">"{t.quote}"</p>
                                <div className="flex items-center gap-4 mt-auto">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-700 relative">
                                        <Image
                                            src={t.avatar}
                                            alt={t.author}
                                            fill
                                            className="object-cover"
                                            sizes="48px"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold">{t.author}</h4>
                                        <p className="text-sm text-gray-500">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}
