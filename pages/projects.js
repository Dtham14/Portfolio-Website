import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import CaseStudy from "../components/CaseStudy";
import { caseStudies } from "../data/caseStudies";
import Image from "next/image";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaCheck,
} from "react-icons/fa";

const featured = {
    title: "QuizNotes",
    tagline: "RCM Levels 5–8 theory homework that marks itself",
    image: "/quiznotes logo.jpg",
    tags: ["Next.js", "React", "Supabase"],
    demoLink: "https://www.quiznotes.ca/",
    repoLink: "https://github.com/Dtham14/QuizNotes",
    problem:
        "There is never enough lesson time for theory. Worksheets go home, come back half finished, and marking them eats the minutes that should go to playing. Teachers rarely know where a student is stuck until exam results come back.",
    built:
        "A web app for private piano studios. Teachers assign auto-graded quizzes aligned with the RCM Theory Syllabus (2016 Edition), Levels 5 to 8. Every attempt gets fresh questions and is marked instantly, the whole roster shows per-category progress on one screen, and a one-page report goes home each month under the studio's name.",
    features: [
        "Six RCM knowledge categories: notation, rhythm, scales, intervals, chords, terms",
        "Fresh questions on every attempt, marked before the tab closes",
        "Class codes and one due date for the whole studio",
        "Roster view that flags who needs help, and in which category",
        "Timed 45-minute mock exam scored against the RCM pass mark",
        "Monthly parent reports sent in the studio's name",
    ],
    audience:
        "Private piano teachers with RCM students. Students practise free, forever. Studios pay one flat plan after a 14-day trial, no card needed.",
    note: "QuizNotes is an independent study tool and is not affiliated with or endorsed by The Royal Conservatory of Music.",
};

export default function Projects() {
    return (
        <Layout title="Projects - Daniel Tham">
            <PageHeader
                title="Things I've built"
                intro="Teaching shows me where students get stuck. Building lets me do something about it. Here's the software side of that, starting with the one I use in my own studio."
            />

            {/* Featured Case Study */}
            <section className="pb-16">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="glass-card overflow-hidden relative">
                        <div className="relative p-8 md:p-12">
                            <div className="flex flex-col md:flex-row md:items-start gap-8 mb-10">
                                <div className="w-20 h-20 rounded-lg overflow-hidden ring-4 ring-amber-500/20 flex-shrink-0 relative">
                                    <Image
                                        src={featured.image}
                                        alt="QuizNotes logo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="text-xs font-medium text-amber-500">Live product</span>
                                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-2">{featured.title}</h2>
                                    <p className="text-lg text-[#43506b]">{featured.tagline}</p>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {featured.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 text-xs font-medium bg-[#d5ddea] text-[#43506b] rounded"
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
                                    <h3 className="font-semibold text-sm text-amber-500 mb-3">The problem</h3>
                                    <p className="text-[#43506b] text-sm leading-relaxed">{featured.problem}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm text-amber-500 mb-3">What I built</h3>
                                    <p className="text-[#43506b] text-sm leading-relaxed">{featured.built}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm text-amber-500 mb-3">Who it&apos;s for</h3>
                                    <p className="text-[#43506b] text-sm leading-relaxed">{featured.audience}</p>
                                </div>
                            </div>

                            <div className="mt-10 pt-8 border-t border-[#d5ddea]">
                                <h3 className="font-semibold text-sm text-[#43506b] mb-4">What&apos;s inside</h3>
                                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
                                    {featured.features.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-[#43506b]">
                                            <FaCheck className="text-amber-500 text-xs flex-shrink-0 mt-1" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-xs text-[#5a6781]">{featured.note}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects shown with screenshots */}
            <section className="pt-8 md:pt-16 pb-24 md:pb-32">
                <div className="max-w-6xl mx-auto px-6 space-y-28 md:space-y-40">
                    {caseStudies.map((study) => <CaseStudy key={study.slug} {...study} />)}
                </div>
            </section>
        </Layout>
    );
}
