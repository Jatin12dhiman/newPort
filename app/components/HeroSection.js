"use client"

import { motion } from "framer-motion"
import { Sparkles, Code, Palette, Zap } from "lucide-react"
import { Button } from "@/app/components/ui/button"

export default function HeroSection() {
    const skills = [
        { name: "Frontend", icon: Code, color: "text-violet-500" },
        { name: "Backend", icon: Zap, color: "text-amber-500" },
        { name: "UI/UX", icon: Palette, color: "text-pink-500" },
    ]

    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center pt-16 overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 animated-gradient opacity-10" />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 grid-pattern" />

            {/* Floating orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/30 rounded-full blur-3xl floating-orb" />
            <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl floating-orb-slow" />
            <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl floating-orb-fast" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative z-10 space-y-8 max-w-4xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary"
                >
                    <Sparkles className="w-4 h-4" />
                    BTech Student | Open to Opportunities
                </motion.div>

                <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight">
                    <motion.span
                        className="text-gradient inline-block"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        Hi, I'm Jatin
                    </motion.span>
                    <br />
                    <span className="text-foreground inline-flex flex-wrap justify-center">
                        {"Full Stack Developer".split("").map((letter, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: 0.5 + index * 0.05,
                                    duration: 0.3,
                                    ease: "easeOut"
                                }}
                                className={letter === " " ? "mr-3" : ""}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    A passionate BTech student crafting modern web experiences. I build
                    <span className="text-primary font-semibold"> scalable</span>,
                    <span className="text-pink-500 font-semibold"> responsive</span>, and
                    <span className="text-blue-500 font-semibold"> full-stack</span> applications with React, Next.js & Node.js.
                </p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex gap-4 justify-center flex-wrap"
                >
                    <Button size="lg" className="group pulse-glow rounded-full px-8" asChild>
                        <a href="#projects">
                            View Projects
                            <motion.span
                                className="ml-2 inline-block"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                →
                            </motion.span>
                        </a>
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full px-8 border-2" asChild>
                        <a href="#contact">Contact Me</a>
                    </Button>
                </motion.div>

                {/* Skill badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex gap-6 justify-center pt-8"
                >
                    {skills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + i * 0.1 }}
                            className="flex items-center gap-2 text-muted-foreground"
                        >
                            <skill.icon className={`w-5 h-5 ${skill.color}`} />
                            <span className="text-sm font-medium">{skill.name}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2"
                >
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </motion.div>
            </motion.div>
        </section>
    )
}
