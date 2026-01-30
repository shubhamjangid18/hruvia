"use client"

import Link from "next/link"
import { useForm } from "react-hook-form"
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Footer() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    const onSubmit = async (data: any) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        console.log(data)
        alert("Subscribed!")
    }

    return (
        <footer className="bg-gray-950 border-t border-white/5 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div>
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-2xl font-bold tracking-tighter text-white">
                                HR<span className="text-[#d4ff00]">uvia</span>
                            </span>
                        </Link>
                        <div className="space-y-4 text-gray-400 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[#d4ff00] mt-0.5" />
                                <p>123 Innovation Drive,<br />Tech Valley, CA 94043</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[#d4ff00]" />
                                <a href="mailto:hello@hruvia.com" className="hover:text-white transition-colors">hello@hruvia.com</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[#d4ff00]" />
                                <a href="tel:+15551234567" className="hover:text-white transition-colors">+1 (555) 123-4567</a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Product</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Enterprise</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Case Studies</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Documentation</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Company</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Press Kit</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff00] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest HR trends and updates.</p>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                            <div className="relative">
                                <input
                                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                    type="email"
                                    placeholder="Enter your email"
                                    className={cn(
                                        "w-full bg-gray-900 border border-gray-800 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[#d4ff00] transition-colors",
                                        errors.email && "border-red-500 focus:border-red-500"
                                    )}
                                />
                            </div>
                            <Button type="submit" variant="neon" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Subscribing...
                                    </>
                                ) : (
                                    "Subscribe"
                                )}
                            </Button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2026 HRuvia Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <a key={i} href="#" className="text-gray-500 hover:text-white hover:scale-110 transition-all">
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
