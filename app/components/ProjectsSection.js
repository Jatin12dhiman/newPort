"use client"

import { motion } from "framer-motion"
import { Code, ExternalLink } from "lucide-react"
import { Button } from "@/app/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/app/components/ui/card"

export default function ProjectsSection() {
    const projects = [
        {
            title: "Medium Blogging Platform",
            description: "A blazing-fast, secure blog platform with edge-native Hono enabling seamless user authentication, dynamic content creation, and a robust commenting system powered by PostgreSQL and Prisma ORM.",
            tags: ["React.js", "Hono", "PostgreSQL", "Prisma", "JWT", "Tailwind CSS", "TypeScript"],
            link: "https://mediumfornted-blog.vercel.app/",
            gradient: "from-emerald-500 to-teal-500",
            image: "/blog.jpeg",
        },
         {
            title: "Propluse - Real Estate Platform",
            description: "A full-stack real estate platform with role-based authentication (User/Agent/Admin), Redux Toolkit for state management, Firebase Storage for media, and responsive UI with Radix UI and Framer Motion animations.",
            tags: ["Next.js", "MongoDB", "Tailwind CSS", "Radix UI", "Redux Toolkit"],
            link: "https://propluse-user-one.vercel.app/",
            gradient: "from-pink-500 to-rose-500",
            image: "/propluse.jpeg",
        },
        {
            title: "Paytm - Digital Wallet",
            description: "A secure digital wallet application featuring JWT-based authentication and real-time data management for seamless, token-secured transactions with a dashboard displaying users to pay and account balance.",
            tags: ["React.js", "Express.js", "MongoDB", "Node.js", "Tailwind CSS"],
            link: "https://pay-tm-theta.vercel.app/",
            gradient: "from-blue-500 to-indigo-500",
            image: "/paytm.jpeg",
        },
       
        {
            title: "Near Market",
            description: "A modern frontend e-commerce application with clean UI, seamless product browsing, and smooth user experience built with React and Redux for state management.",
            tags: ["React", "Redux", "Tailwind CSS", "HTML"],
            link: "https://near-mrkt.vercel.app/",
            gradient: "from-amber-500 to-orange-500",
            image: "/NearMrkt.jpeg",
        },
    ]

    return (
        <section id="projects" className="relative py-32 px-4 md:px-8 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30" />
            <div className="absolute inset-0 grid-pattern" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-semibold tracking-wide uppercase text-sm">Portfolio</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gradient">Featured Projects</h2>
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        Here are some of my recent works that showcase my skills and passion for building great products.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <Card className="group h-full flex flex-col overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm">
                                {/* Project image */}
                                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                </div>

                                <CardHeader className="pb-2">
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                                    <CardDescription className="text-base">{project.description}</CardDescription>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>

                                <CardFooter className="pt-0">
                                    <Button variant="ghost" className="w-full gap-2 group-hover:bg-primary/10" asChild>
                                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-4 w-4" /> View Project
                                        </a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
