import Layout from "../components/Layout";
import Link from "next/link";
import Image from "next/image";
import {
    FaMusic,
    FaChalkboardTeacher,
    FaCode,
    FaArrowRight,
    FaGraduationCap,
    FaQuoteLeft,
    FaStar,
    FaBriefcase,
    FaExternalLinkAlt,
} from "react-icons/fa";
import { testimonials } from "../data/testimonials";
import { experience } from "../data/experience";

export default function Home() {
    return (
        <Layout title="Daniel Tham - Educator, Curriculum Designer & Developer">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
                </div>

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(#2b2319 1px, transparent 1px), linear-gradient(90deg, #2b2319 1px, transparent 1px)`,
                        backgroundSize: '60px 60px'
                    }}
                />

                <div className="relative max-w-6xl mx-auto px-6 py-20">
                    <div className="max-w-3xl">
                        {/* Badge */}
                        <div className="animate-fade-up stagger-1">
                            <span className="badge mb-6">
                                Now Accepting Piano Students
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="animate-fade-up stagger-2 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
                            I teach kids <span className="text-gradient">music</span> and{" "}
                            <span className="text-gradient">code</span>, and build tools that help them learn.
                        </h1>

                        {/* Subtitle */}
                        <p className="animate-fade-up stagger-3 text-xl md:text-2xl text-[#6b5d4c] leading-relaxed mb-8 max-w-2xl">
                            Education Assistant and piano teacher based in the Lower Mainland, BC. Former ADST instructor and curriculum manager. Creator of QuizNotes, auto-graded RCM theory homework for piano studios.
                        </p>

                        {/* CTA Buttons */}
                        <div className="animate-fade-up stagger-4 flex flex-wrap gap-4">
                            <Link href="/services/piano-lessons" className="btn-primary group">
                                Book a Piano Lesson
                                <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link href="/projects" className="btn-secondary group">
                                <FaCode className="text-sm" />
                                See What I&apos;ve Built
                            </Link>
                            <Link href="/experience" className="btn-secondary group">
                                <FaGraduationCap className="text-sm" />
                                Experience
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="animate-fade-up stagger-5 mt-16 flex flex-wrap gap-8 md:gap-12">
                            <div>
                                <div className="text-3xl md:text-4xl font-bold text-gradient">4–12</div>
                                <div className="text-sm text-[#9c8b73] mt-1">Ages I Teach</div>
                            </div>
                            <div>
                                <div className="text-3xl md:text-4xl font-bold text-gradient">3+</div>
                                <div className="text-sm text-[#9c8b73] mt-1">Years Teaching</div>
                            </div>
                            <div>
                                <div className="text-3xl md:text-4xl font-bold text-gradient">B.Sc.</div>
                                <div className="text-sm text-[#9c8b73] mt-1">Computer Science, SFU</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in stagger-6">
                    <div className="w-6 h-10 rounded-full border-2 border-[#e7dac3] flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-amber-500 rounded-full animate-bounce" />
                    </div>
                </div>
            </section>

            {/* What I Do - Three Doors */}
            <section className="py-24 relative">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="badge mb-4">What I Do</span>
                        <h2 className="section-title">Three things, one approach</h2>
                        <p className="section-subtitle mx-auto">
                            Everything I do comes back to the same idea: students learn best when they&apos;re building something real.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <Link href="/services/piano-lessons" className="glass-card glass-card-hover p-8 flex flex-col group">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center mb-6">
                                <FaMusic className="text-2xl text-amber-500" />
                            </div>
                            <span className="text-xs font-medium text-amber-500 uppercase tracking-wider mb-2">Now booking</span>
                            <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-500 transition-colors">Piano Lessons</h3>
                            <p className="text-[#6b5d4c] text-sm leading-relaxed flex-grow">
                                1-on-1, in-person lessons for ages 4–12 at Simusique Studio in Coquitlam, following the RCM curriculum and Faber Piano Adventures books.
                            </p>
                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-500">
                                Book a lesson <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link href="/experience" className="glass-card glass-card-hover p-8 flex flex-col group">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center mb-6">
                                <FaChalkboardTeacher className="text-2xl text-amber-500" />
                            </div>
                            <span className="text-xs font-medium text-amber-500 uppercase tracking-wider mb-2">In the classroom</span>
                            <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-500 transition-colors">Classroom & Curriculum</h3>
                            <p className="text-[#6b5d4c] text-sm leading-relaxed flex-grow">
                                Education Assistant supporting students with IEPs. Former ADST instructor and curriculum manager for coding, robotics, and 3D modeling in Lower Mainland elementary schools.
                            </p>
                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-500">
                                See experience <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link href="/projects" className="glass-card glass-card-hover p-8 flex flex-col group">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center mb-6">
                                <FaCode className="text-2xl text-amber-500" />
                            </div>
                            <span className="text-xs font-medium text-amber-500 uppercase tracking-wider mb-2">Building</span>
                            <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-500 transition-colors">Tools for Learning</h3>
                            <p className="text-[#6b5d4c] text-sm leading-relaxed flex-grow">
                                I built QuizNotes: auto-graded RCM Levels 5–8 theory homework for piano studios. Students practise free, and teachers see exactly where each one is stuck.
                            </p>
                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-500">
                                View projects <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-24 relative">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* Left - Visual */}
                        <div className="relative">
                            <div className="aspect-square max-w-md mx-auto relative">
                                {/* Decorative elements */}
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-3xl transform rotate-6" />
                                <div className="absolute inset-0 glass-card rounded-3xl overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#fffdf7] to-[#fbf5ea]" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center p-8">
                                            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 ring-4 ring-amber-500/30 relative">
                                                <Image
                                                    src="/profile-image.jpg"
                                                    alt="Daniel Tham"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <h3 className="text-2xl font-semibold mb-2">Daniel Tham</h3>
                                            <p className="text-[#6b5d4c]">Educator & Curriculum Designer</p>
                                            <p className="text-[#6b5d4c]">Developer, QuizNotes</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Floating elements */}
                                <div className="hidden sm:flex absolute -top-4 -right-4 w-20 h-20 glass-card rounded-2xl items-center justify-center text-amber-500 text-3xl animate-float" style={{animationDuration: '3s'}}>
                                    <FaMusic />
                                </div>
                                <div className="hidden sm:flex absolute -bottom-4 -left-4 w-16 h-16 glass-card rounded-2xl items-center justify-center text-amber-500 text-2xl animate-float" style={{animationDuration: '4s', animationDelay: '1s'}}>
                                    <FaCode />
                                </div>
                            </div>
                        </div>

                        {/* Right - Content */}
                        <div>
                            <span className="badge mb-4">About Me</span>
                            <h2 className="section-title">
                                A teacher who builds
                            </h2>
                            <div className="space-y-4 text-[#6b5d4c] leading-relaxed">
                                <p>
                                    I&apos;m <span className="text-[#2b2319] font-medium">Daniel Tham</span>. I spend my days in a CISVA elementary classroom as an <span className="text-amber-500">Education Assistant</span>, supporting students with Individualized Education Plans, and my evenings teaching <span className="text-amber-500">piano</span> to kids ages 4 to 12 at Simusique Studio in Coquitlam, using the RCM curriculum and Faber Piano Adventures books.
                                </p>
                                <p>
                                    Before that, I spent two years as an ADST instructor in Lower Mainland elementary schools, teaching coding, robotics, and 3D modeling, while also serving as <span className="text-amber-500">Curriculum Manager</span> at Cloverdale Robotics Learning, where I wrote the Python, Scratch, and Micro:bit programs used by its partner schools.
                                </p>
                                <p>
                                    I also build software. <span className="text-amber-500">QuizNotes</span> started because there is never enough lesson time for theory. It gives piano students auto-graded RCM Levels 5 to 8 theory homework that marks itself, and shows teachers exactly where each student is stuck before the next lesson. Teaching shows me the problem. Building lets me fix it.
                                </p>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link href="/experience" className="btn-secondary group">
                                    Full Experience
                                    <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                                </Link>
                                <a
                                    href="https://www.quiznotes.ca/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary group"
                                >
                                    Try QuizNotes
                                    <FaExternalLinkAlt className="text-xs" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f4ead9] to-transparent" />

                <div className="relative max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="badge mb-4">Experience</span>
                        <h2 className="section-title">
                            Where I&apos;ve taught
                        </h2>
                        <p className="section-subtitle mx-auto">
                            Classroom support, piano instruction, and the STEM curriculum work that shaped how I teach
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {experience.map((item, index) => (
                            <div key={index} className="glass-card glass-card-hover p-5 flex flex-col">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-3">
                                    <FaBriefcase className="text-amber-500 text-sm" />
                                </div>
                                <h3 className="font-semibold text-sm mb-1">{item.role}</h3>
                                <p className="text-xs text-[#9c8b73]">{item.org}</p>
                                <p className="text-xs text-[#9c8b73]">{item.period}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/experience" className="btn-secondary group">
                            View Full Experience
                            <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 relative">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="badge mb-4">Testimonials</span>
                        <h2 className="section-title">
                            What people say
                        </h2>
                        <p className="section-subtitle mx-auto">
                            From students, parents, and schools I&apos;ve taught coding and STEM with
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="glass-card p-6 relative group"
                            >
                                {/* Quote Icon */}
                                <div className="absolute -top-3 -left-3 w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                                    <FaQuoteLeft className="text-amber-500 text-sm" />
                                </div>

                                {/* Rating */}
                                <div className="flex gap-1 mb-4 mt-2">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} className="text-amber-500 text-sm" />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="text-[#6b5d4c] leading-relaxed mb-6">
                                    &ldquo;{testimonial.content}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3 pt-4 border-t border-[#e7dac3]">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center">
                                        <span className="text-amber-500 font-semibold text-sm">
                                            {testimonial.name.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">{testimonial.name}</p>
                                        <p className="text-xs text-[#9c8b73]">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="relative glass-card p-12 md:p-16 text-center overflow-hidden">
                        {/* Background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-600/10" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Let&apos;s work together
                            </h2>
                            <p className="text-[#6b5d4c] text-lg mb-8 max-w-xl mx-auto">
                                Looking for piano lessons for your child, or a piano teacher who wants to try QuizNotes with your studio? I&apos;d love to hear from you.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link href="/contact" className="btn-primary group">
                                    Let&apos;s Connect
                                    <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                                </Link>
                                <Link href="/projects" className="btn-secondary">
                                    Explore Projects
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
