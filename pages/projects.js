import Layout from "../components/Layout";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaChevronDown,
    FaChevronUp,
    FaCheck,
    FaArrowRight,
} from "react-icons/fa";

const featured = {
    title: "QuizNotes",
    tagline: "Music theory that students actually want to practice",
    image: "/quiznotes logo.jpg",
    tags: ["Next.js", "React", "Supabase"],
    demoLink: "https://www.quiznotes.ca/",
    repoLink: "https://github.com/Dtham14/QuizNotes",
    problem:
        "Music theory is the part of piano lessons students put off. Worksheets are dry, feedback is slow, and most practice apps aren't built for a teacher running a class.",
    built:
        "A web platform that turns theory drills into short, gamified quizzes. Students earn XP, level up, keep daily streaks, and climb a global leaderboard. Teachers create classes, write custom quizzes with real notation, and track each student's progress.",
    features: [
        "Staff and note identification drills",
        "Ear training exercises",
        "XP, levels, achievements, and daily streaks",
        "Global and class leaderboards",
        "Educator dashboard with custom quizzes and progress tracking",
    ],
    audience: "Piano students, music classrooms, and teachers who want practice to happen between lessons.",
};

const projects = [
    {
        title: "AI Draft-Assistant for Epic Seven",
        description: "Machine-learning prediction tool for a mobile game's PvP draft phase",
        fullDescription:
            "A web tool that helps Epic Seven players predict player-versus-player match outcomes during the draft phase using data-centric and machine-learning techniques. Built for CMPT 419 at Simon Fraser University.",
        image: "",
        tags: ["Python", "Scikit-learn", "Flask"],
        demoLink: "https://epic-seven-real-time-arena-draft.onrender.com/",
        repoLink: "https://github.com/Dtham14/AI-Tool-for-Mobile-Game-Epic-Seven-",
    },
    {
        title: "This Website",
        description: "The site you're reading right now",
        fullDescription:
            "Built with Next.js and Tailwind CSS. Warm light theme with amber accents, responsive layout, and a contact form wired up through EmailJS. Content lives in plain data files so it's quick to update.",
        image: "",
        tags: ["Next.js", "React", "Tailwind CSS"],
        repoLink: "https://github.com/Dtham14/Portfolio-Website",
    },
];

export default function Projects() {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const toggleExpand = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <Layout title="Projects - Daniel Tham">
            {/* Header */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
                </div>

                <div className="relative max-w-6xl mx-auto px-6">
                    <div className="max-w-2xl">
                        <span className="badge mb-4">Projects</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Things I&apos;ve <span className="text-gradient">built</span>
                        </h1>
                        <p className="text-lg text-[#6b5d4c] leading-relaxed">
                            Teaching shows me where students get stuck. Building lets me do something about it. Here&apos;s the software side of that.
                        </p>
                    </div>
                </div>
            </section>

            {/* Featured Case Study */}
            <section className="pb-16">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="glass-card overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-600/10" />
                        <div className="relative p-8 md:p-12">
                            <div className="flex flex-col md:flex-row md:items-start gap-8 mb-10">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-amber-500/20 flex-shrink-0 relative">
                                    <Image
                                        src={featured.image}
                                        alt="QuizNotes logo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="text-xs font-medium text-amber-500 uppercase tracking-wider">Featured · Live product</span>
                                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-2">{featured.title}</h2>
                                    <p className="text-lg text-[#6b5d4c]">{featured.tagline}</p>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {featured.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 text-xs font-medium bg-[#e7dac3] text-[#6b5d4c] rounded"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
                                    <a
                                        href={featured.demoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary group justify-center"
                                    >
                                        Try QuizNotes
                                        <FaExternalLinkAlt className="text-xs" />
                                    </a>
                                    <a
                                        href={featured.repoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary justify-center"
                                    >
                                        <FaGithub />
                                        Source
                                    </a>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                <div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wider text-amber-500 mb-3">The problem</h3>
                                    <p className="text-[#6b5d4c] text-sm leading-relaxed">{featured.problem}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wider text-amber-500 mb-3">What I built</h3>
                                    <p className="text-[#6b5d4c] text-sm leading-relaxed">{featured.built}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm uppercase tracking-wider text-amber-500 mb-3">Who it&apos;s for</h3>
                                    <p className="text-[#6b5d4c] text-sm leading-relaxed">{featured.audience}</p>
                                </div>
                            </div>

                            <div className="mt-10 pt-8 border-t border-[#e7dac3]">
                                <h3 className="font-semibold text-sm uppercase tracking-wider text-[#6b5d4c] mb-4">What&apos;s inside</h3>
                                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
                                    {featured.features.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-[#6b5d4c]">
                                            <FaCheck className="text-amber-500 text-xs flex-shrink-0 mt-1" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Projects */}
            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-8">
                        <span className="badge mb-4">More Work</span>
                        <h2 className="text-2xl font-bold">Other projects</h2>
                    </div>
                    <div className="grid gap-8 md:grid-cols-2">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="glass-card overflow-hidden group flex flex-col"
                            >
                                {/* Image */}
                                <div className="relative h-40 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#fffdf7] to-transparent z-10" />
                                    {project.image ? (
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#fffdf7] via-[#e7dac3] to-[#fffdf7] flex items-center justify-center">
                                            <div className="text-6xl font-bold text-amber-500/20 group-hover:text-amber-500/30 transition-colors">
                                                {project.title.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {project.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-2 py-1 text-xs font-medium bg-[#e7dac3] text-[#6b5d4c] rounded"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-xl font-semibold mb-2 group-hover:text-amber-500 transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-[#6b5d4c] text-sm mb-4">
                                        {project.description}
                                    </p>

                                    {expandedIndex === index && (
                                        <div className="mb-4 pt-4 border-t border-[#e7dac3]">
                                            <p className="text-[#6b5d4c] text-sm leading-relaxed">
                                                {project.fullDescription}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-3 mt-auto pt-4">
                                        {project.repoLink && (
                                            <a
                                                href={project.repoLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#e7dac3] hover:bg-[#dccba9] rounded-lg transition-colors"
                                            >
                                                <FaGithub />
                                                Code
                                            </a>
                                        )}
                                        {project.demoLink && (
                                            <a
                                                href={project.demoLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-[#fbf5ea] rounded-lg transition-colors"
                                            >
                                                <FaExternalLinkAlt className="text-xs" />
                                                Demo
                                            </a>
                                        )}
                                        <button
                                            onClick={() => toggleExpand(index)}
                                            className="ml-auto flex items-center gap-1 text-sm text-[#9c8b73] hover:text-amber-500 transition-colors"
                                        >
                                            {expandedIndex === index ? (
                                                <>
                                                    Less <FaChevronUp className="text-xs" />
                                                </>
                                            ) : (
                                                <>
                                                    More <FaChevronDown className="text-xs" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-600/5" />
                        <div className="relative">
                            <h2 className="text-2xl md:text-3xl font-bold mb-3">
                                Want QuizNotes in your classroom?
                            </h2>
                            <p className="text-[#6b5d4c] mb-6 max-w-md mx-auto">
                                I&apos;m happy to set up a class, walk through the educator tools, or just talk shop about any of these projects.
                            </p>
                            <Link href="/contact" className="btn-primary group">
                                Get In Touch
                                <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
