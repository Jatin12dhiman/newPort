"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

export default function AboutSection() {
    const stats = [
        { value: "2+", label: "Years Exp" },
        { value: "10+", label: "Projects" },
        { value: "5+", label: "Clients" },
    ]

    return (
        <section id="about" className="relative py-32 px-4 md:px-8 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-16">
                        <span className="text-primary font-semibold tracking-wide uppercase text-sm">About Me</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gradient">Who I Am</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                I'm <span className="text-foreground font-semibold">Jatin Dhiman</span>, a passionate Full Stack Developer and BTech student with expertise in building modern web applications using React, Next.js, Node.js, and various databases.
                            </p>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                I love solving complex problems and transforming ideas into scalable, production-ready applications. My focus is on writing clean, maintainable code and creating seamless user experiences.
                            </p>

                            <div className="flex items-center gap-3 pt-4">
                                <div className="p-2 rounded-full bg-primary/10">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <span className="text-foreground font-medium">India</span>
                            </div>

                            {/* Stats */}
                            {/* <div className="grid grid-cols-3 gap-4 pt-8">
                                {stats.map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="text-center p-4 rounded-2xl bg-secondary/50 border"
                                    >
                                        <div className="text-3xl font-bold text-gradient">{stat.value}</div>
                                        <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                                    </motion.div>
                                ))}
                            </div> */}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative aspect-square rounded-3xl overflow-hidden">
                                {/* Gradient border effect */}
                                <div className="absolute inset-0 animated-gradient opacity-80 rounded-3xl" />
                                <div className="absolute inset-[3px] bg-background rounded-3xl overflow-hidden">
                                    <img
                                        src="/jatin.jpeg"
                                        alt="Jatin Dhiman"
                                        className="absolute inset-0 w-full h-full object-cover object-[50%_30%]"
                                    />
                                </div>
                            </div>
                            {/* Floating decoration */}
                            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 rounded-2xl blur-xl" />
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-pink-500/20 rounded-full blur-xl" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
