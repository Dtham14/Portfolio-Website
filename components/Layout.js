import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { HiMenuAlt4, HiX } from "react-icons/hi";

const DEFAULT_DESCRIPTION =
    "Daniel Tham is a teacher and developer in the Lower Mainland, BC. Classroom support, piano lessons, coding curriculum, and QuizNotes, theory homework that marks itself.";

// `area` picks the accent colour: classroom, piano, coding or software.
export default function Layout({ children, title = "Daniel Tham Portfolio", description = DEFAULT_DESCRIPTION, area }) {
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
        <div className="min-h-screen flex flex-col" data-area={area}>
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
                        ? "py-3 bg-[#f4f6fa]/80 backdrop-blur-xl border-b border-[#d5ddea]"
                        : "py-5 bg-transparent"
                }`}
            >
                <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <Image src="/icon.svg" alt="" width={32} height={32} unoptimized />
                        <span className="font-display font-bold text-xl">
                            Daniel Tham
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-1">
                        {menuLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                                        isActive(link.href)
                                            ? "text-[#14213d]"
                                            : "text-[#43506b] hover:text-[#14213d]"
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
                        className="md:hidden p-2 text-2xl text-[#43506b] hover:text-[#14213d] transition-colors"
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
            <footer className="border-t border-[#d5ddea] bg-[#f4f6fa]">
                <div className="max-w-6xl mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="md:col-span-2">
                            <Link href="/" className="flex items-center gap-3 mb-4">
                                <Image src="/icon.svg" alt="" width={32} height={32} unoptimized />
                                <span className="font-display font-bold text-xl">
                                    Daniel Tham
                                </span>
                            </Link>
                            <p className="text-[#5a6781] text-sm leading-relaxed max-w-sm mb-6">
                                Educator and developer based in the Lower Mainland, BC. I teach piano, support students in the classroom, and build learning tools like QuizNotes.
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="https://github.com/Dtham14"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-[#ffffff] border border-[#d5ddea] flex items-center justify-center text-[#43506b] hover:text-amber-500 hover:border-amber-500 transition-all"
                                    aria-label="GitHub"
                                >
                                    <AiFillGithub className="text-xl" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/dtham14/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-[#ffffff] border border-[#d5ddea] flex items-center justify-center text-[#43506b] hover:text-amber-500 hover:border-amber-500 transition-all"
                                    aria-label="LinkedIn"
                                >
                                    <AiFillLinkedin className="text-xl" />
                                </a>
                                <a
                                    href="https://www.quiznotes.ca/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-[#ffffff] border border-[#d5ddea] flex items-center justify-center hover:border-amber-500 transition-all overflow-hidden group"
                                    aria-label="QuizNotes"
                                >
                                    <Image src="/quiznotes logo.jpg" alt="QuizNotes" width={24} height={24} className="rounded object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold text-sm text-[#43506b] mb-4">
                                Navigation
                            </h4>
                            <ul className="space-y-3">
                                {navLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-[#5a6781] hover:text-amber-500 transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="font-semibold text-sm text-[#43506b] mb-4">
                                Teaching & Work
                            </h4>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/services/piano-lessons" className="text-sm text-[#5a6781] hover:text-amber-500 transition-colors">
                                        Piano Lessons
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/experience" className="text-sm text-[#5a6781] hover:text-amber-500 transition-colors">
                                        Experience
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/projects" className="text-sm text-[#5a6781] hover:text-amber-500 transition-colors">
                                        Projects
                                    </Link>
                                </li>
                                <li>
                                    <a href="https://www.quiznotes.ca/" target="_blank" rel="noopener noreferrer" className="text-sm text-[#5a6781] hover:text-amber-500 transition-colors">
                                        QuizNotes
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-8 border-t border-[#e3e9f2] flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-[#5a6781]">
                            © {new Date().getFullYear()} Daniel Tham. All rights reserved.
                        </p>
                        <p className="text-xs text-[#5a6781]">
                            Built with Next.js & Tailwind CSS
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
