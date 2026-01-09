"use client"

import { motion } from "framer-motion"
import { FileDown } from "lucide-react"
import { Button } from "@/app/components/ui/button"
import { Card } from "@/app/components/ui/card"

export default function ResumeSection() {
    return (
        <section id="resume" className="relative py-24 px-4 md:px-8 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-pink-500/5" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-12">
                        <span className="text-primary font-semibold tracking-wide uppercase text-sm">Resume</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gradient">My Resume</h2>
                        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
                            Download my resume to learn more about my experience, skills, and qualifications.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative"
                    >
                        <Card className="border-2 bg-card/80 backdrop-blur-sm overflow-hidden">
                            <div className="grid md:grid-cols-2 items-center">
                                {/* Resume Preview */}
                                <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary/20 via-violet-500/10 to-pink-500/20 flex items-center justify-center">
                                    <div className="absolute inset-0 grid-pattern opacity-50" />
                                    <div className="relative z-10 text-center space-y-4">
                                        <div className="w-20 h-24 mx-auto bg-white/90 dark:bg-white/10 rounded-lg shadow-lg flex flex-col items-center justify-center border">
                                            <div className="w-12 h-1 bg-primary/40 rounded mb-2" />
                                            <div className="w-10 h-1 bg-muted-foreground/30 rounded mb-1" />
                                            <div className="w-14 h-1 bg-muted-foreground/30 rounded mb-1" />
                                            <div className="w-8 h-1 bg-muted-foreground/30 rounded mb-2" />
                                            <div className="w-12 h-1 bg-muted-foreground/20 rounded mb-1" />
                                            <div className="w-10 h-1 bg-muted-foreground/20 rounded" />
                                        </div>
                                        <p className="text-sm font-medium text-foreground/70">resume.pdf</p>
                                    </div>
                                </div>

                                {/* Download Info */}
                                <div className="p-8 space-y-6">
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2">Download My Resume</h3>
                                        <p className="text-muted-foreground">
                                            Get a detailed overview of my professional journey, technical skills, and achievements.
                                        </p>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                            <span>5+ Years of Experience</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <div className="w-2 h-2 rounded-full bg-pink-500" />
                                            <span>Full Stack Development</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            <span>Modern Tech Stack</span>
                                        </div>
                                    </div>

                                    <Button
                                        size="lg"
                                        className="w-full rounded-xl h-12 text-base pulse-glow gap-2"
                                        asChild
                                    >
                                        <a
                                            href="https://drive.google.com/uc?export=download&id=1AGOrQtBJ2vXx_KvzuBWWoAHbR9lyByyW"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FileDown className="h-5 w-5" />
                                            Download Resume
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </Card>

                        {/* Decorative elements */}
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl" />
                        <div className="absolute -top-4 -left-4 w-20 h-20 bg-pink-500/20 rounded-full blur-xl" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
