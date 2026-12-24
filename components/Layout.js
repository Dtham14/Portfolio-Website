import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { HiMenuAlt4, HiX } from "react-icons/hi";

const DEFAULT_DESCRIPTION =
    "Daniel Tham is a teacher and developer in the Lower Mainland, BC. Classroom support, piano lessons, coding curriculum, and QuizNotes, theory homework that marks itself.";

export default function Layout({ children, title = "Daniel Tham Portfolio", description = DEFAULT_DESCRIPTION }) {
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/services/piano-lessons", label: "Piano Lessons" },
        { href: "/experience", label: "Experience" },
        { href: "/projects", label: "Projects" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
    ];

    const elsewhere = [
        { href: "https://www.quiznotes.ca/", label: "QuizNotes" },
        { href: "https://github.com/Dtham14", label: "GitHub" },
        { href: "https://www.linkedin.com/in/dtham14/", label: "LinkedIn" },
    ];

    // Contact has its own button in the header.
    const menuLinks = navLinks.filter(({ href }) => href !== "/contact");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isActive = (path) => {
        if (path === "/") return router.pathname === "/";
        return router.pathname.startsWith(path);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <link rel="icon" href="/favicon.ico" sizes="32x32" />
                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
            </Head>

            {/* Navigation */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? "py-3 bg-white/90 backdrop-blur-xl border-b border-[#d5ddea]"
                        : "py-5 bg-transparent"
                }`}
            >
                <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <span className="font-display font-bold text-2xl">
                            Daniel Tham
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-1">
                        {menuLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`relative px-4 py-2 text-base font-medium transition-colors ${
                                        isActive(link.href)
                                            ? "text-[#14213d]"
                                            : "text-[#14213d] hover:underline underline-offset-8"
                                    }`}
                                >
                                    {link.label}
                                    {isActive(link.href) && (
                                        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#14213d]" />
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button (Desktop) */}
                    <div className="hidden md:block">
                        <Link
                            href="/contact"
                            className="btn-primary text-sm"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-2xl text-[#14213d] hover:underline underline-offset-8 transition-colors"
                        aria-label="Toggle menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <HiX /> : <HiMenuAlt4 />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 right-0 bg-[#e8edf6] border-b border-[#d5ddea] py-4 animate-fade-in">
                        <ul className="max-w-6xl mx-auto px-6 space-y-1">
                            {menuLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                            isActive(link.href)
                                                ? "bg-[#ffffff] text-amber-500"
                                                : "text-[#43506b] hover:bg-[#ffffff] hover:text-[#14213d]"
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-2">
                                <Link
                                    href="/contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="btn-primary w-full justify-center"
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-1 pt-24">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-[#14213d] text-white">
                <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
                    <div>
                        <p className="font-display text-3xl md:text-4xl leading-tight max-w-[18ch]">
                            Lessons, your school, or QuizNotes: write to me.
                        </p>
                        <a href="mailto:decodewithdaniel@gmail.com" className="inline-block mt-6 text-lg underline underline-offset-4 hover:decoration-2">
                            decodewithdaniel@gmail.com
                        </a>
                    </div>
                    <div className="grid grid-cols-2 gap-8 md:justify-self-end md:gap-20">
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:underline underline-offset-4">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                        <ul className="space-y-3">
                            {elsewhere.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <p className="text-[#b4c2e7]">© {new Date().getFullYear()} Daniel Tham</p>
                </div>
            </footer>
        </div>
    );
}
