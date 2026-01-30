"use client"

import { Disclosure, Transition } from "@headlessui/react"
import { ChevronUp, HelpCircle } from "lucide-react"
import { motion } from "framer-motion"

const faqs = [
    {
        question: "What is HRuvia?",
        answer: "HRuvia is an all-in-one HR and project management platform designed to help modern teams streamline their workflows, manage payroll, hiring, and projects in one unified interface."
    },
    {
        question: "Is HRuvia suitable for small businesses?",
        answer: "Absolutely! We have plans tailored specifically for startups and small businesses, with scalable features that grow as you do."
    },
    {
        question: "Can I manage payroll and compliance with HRuvia?",
        answer: "Yes, our Payroll module handles automatic calculations, tax filings, and compliance checks for over 100 countries."
    },
    {
        question: "How secure is my employee data on HRuvia?",
        answer: "We use bank-grade encryption (AES-256) and are SOC 2 Type II compliant to ensure your data is always protected."
    },
    {
        question: "Do I need technical skills to use HRuvia?",
        answer: "Not at all. Our interface is designed to be intuitive and user-friendly, requiring no technical background to get started."
    },
    {
        question: "Does HRuvia support remote teams?",
        answer: "Yes, we are remote-first by design. Features like global payroll, async check-ins, and time zone management make leading remote teams effortless."
    }
]

export function FAQ() {
    return (
        <section id="faq" className="py-24 bg-black relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="sticky top-24"
                        >
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-[#d4ff00] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                                <HelpCircle className="text-black w-10 h-10" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                                Got questions?
                            </h2>
                            <p className="text-gray-400">
                                Find answers to the most common questions about HRuvia. Can't find what you're looking for? <a href="#" className="text-[#d4ff00] underline">Contact us</a>.
                            </p>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {faqs.map((faq, index) => (
                            <Disclosure key={index} as="div" className="border border-gray-800 rounded-xl bg-gray-900/30 overflow-hidden">
                                {({ open }) => (
                                    <>
                                        <Disclosure.Button className="flex w-full justify-between px-6 py-5 text-left text-lg font-medium text-white hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring focus-visible:ring-[#d4ff00] focus-visible:ring-opacity-75">
                                            <span>{faq.question}</span>
                                            <ChevronUp
                                                className={`${open ? 'rotate-180 transform' : ''
                                                    } h-6 w-6 text-[#d4ff00] transition-transform duration-300`}
                                            />
                                        </Disclosure.Button>
                                        <Transition
                                            enter="transition duration-100 ease-out"
                                            enterFrom="transform scale-95 opacity-0"
                                            enterTo="transform scale-100 opacity-100"
                                            leave="transition duration-75 ease-out"
                                            leaveFrom="transform scale-100 opacity-100"
                                            leaveTo="transform scale-95 opacity-0"
                                        >
                                            <Disclosure.Panel className="px-6 pb-6 pt-2 text-gray-400 leading-relaxed">
                                                {faq.answer}
                                            </Disclosure.Panel>
                                        </Transition>
                                    </>
                                )}
                            </Disclosure>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
