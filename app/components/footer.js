import Link from "next/link"
import { Github, Linkedin, Twitter, Heart } from "lucide-react"

export default function Footer() {
    const socialLinks = [
        { href: "https://github.com/Jatin12dhiman", icon: Github, label: "GitHub" },
        { href: "https://x.com/jatindhiman_1", icon: Twitter, label: "Twitter" },
        { href: "https://www.linkedin.com/in/jatin-dhiman-6aab4b24a/", icon: Linkedin, label: "LinkedIn" },
    ]

    return (
        <footer className="relative border-t bg-gradient-to-b from-background to-secondary/20 py-16 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center gap-8">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold text-gradient">
                        Portfolio
                    </Link>

                    {/* Navigation */}
                    <nav className="flex gap-8">
                        {["About", "Skills", "Projects", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>

                    {/* Social links */}
                    <div className="flex gap-4">
                        {socialLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="p-3 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-primary/10 hover:scale-110 transition-all"
                                aria-label={link.label}
                            >
                                <link.icon className="h-5 w-5" />
                            </Link>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                    {/* Copyright */}
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                        © 2024 Made with <Heart className="h-4 w-4 text-pink-500 fill-pink-500" /> All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
