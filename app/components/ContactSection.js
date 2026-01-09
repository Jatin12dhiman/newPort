"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Loader2, CheckCircle } from "lucide-react"
import emailjs from "@emailjs/browser"
import { Button } from "@/app/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/app/components/ui/card"
import { Input } from "@/app/components/ui/input"
import { Textarea } from "@/app/components/ui/textarea"

// EmailJS credentials from environment variables
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

export default function ContactSection() {
    const [formData, setFormData] = useState({
        user_name: "",
        user_email: "",
        message: "",
    })
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [error, setError] = useState("")

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        setIsSuccess(false)

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    user_name: formData.user_name,
                    user_email: formData.user_email,
                    message: formData.message,
                    from_name: formData.user_name,
                    reply_to: formData.user_email,
                },
                EMAILJS_PUBLIC_KEY
            )

            setIsSuccess(true)
            setFormData({ user_name: "", user_email: "", message: "" })

            // Reset success message after 5 seconds
            setTimeout(() => setIsSuccess(false), 5000)
        } catch (err) {
            console.error("EmailJS Error:", err)
            setError("Failed to send message. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section id="contact" className="relative py-32 px-4 md:px-8 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute top-20 right-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />

            <div className="max-w-2xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center mb-12">
                        <span className="text-primary font-semibold tracking-wide uppercase text-sm">Contact</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gradient">Get In Touch</h2>
                        <p className="text-muted-foreground mt-4">
                            Have a project in mind? Let's work together to create something amazing.
                        </p>
                    </div>

                    <Card className="border-2 bg-card/80 backdrop-blur-sm shadow-2xl">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl">Send me a message</CardTitle>
                            <CardDescription className="text-base">
                                I'm currently available for freelance work or full-time opportunities.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="user_name" className="text-sm font-medium">Name</label>
                                        <Input
                                            id="user_name"
                                            name="user_name"
                                            placeholder="John Doe"
                                            className="h-12 rounded-xl"
                                            value={formData.user_name}
                                            onChange={handleChange}
                                            required
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="user_email" className="text-sm font-medium">Email</label>
                                        <Input
                                            id="user_email"
                                            name="user_email"
                                            type="email"
                                            placeholder="john@example.com"
                                            className="h-12 rounded-xl"
                                            value={formData.user_email}
                                            onChange={handleChange}
                                            required
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell me about your project..."
                                        rows={5}
                                        className="rounded-xl resize-none"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>

                                {error && (
                                    <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm text-center">
                                        {error}
                                    </div>
                                )}

                                {isSuccess && (
                                    <div className="p-3 rounded-xl bg-green-500/10 text-green-600 text-sm text-center flex items-center justify-center gap-2">
                                        <CheckCircle className="h-4 w-4" />
                                        Message sent successfully! I'll get back to you soon.
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full rounded-xl h-12 text-base pulse-glow"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="mr-2 h-5 w-5" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    )
}
