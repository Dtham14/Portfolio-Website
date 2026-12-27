import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import WorkTimeline from "../components/WorkTimeline";
import { experience } from "../data/experience";
import { services } from "../data/services";
import { testimonials } from "../data/testimonials";
import styles from "../styles/Home.module.css";

const pianoLessons = services.find(({ slug }) => slug === "piano-lessons");

const work = [
    {
        title: "Classroom support",
        body: "I'm an Education Assistant at a CISVA elementary school. I support students with Individualized Education Plans and help the classroom teacher keep the day running.",
        links: [{ href: "/experience", label: "Teaching experience" }],
    },
    {
        title: "Piano lessons",
        body: "I teach one-on-one lessons to kids ages 4 to 12 at Simusique Studio in Coquitlam. Beginners start with Faber Piano Adventures, then move into the RCM curriculum.",
        links: [
            { href: "/services/piano-lessons", label: "About the lessons" },
            { href: pianoLessons.bookingUrl, label: "Book a lesson", external: true },
        ],
    },
    {
        title: "Coding curriculum",
        body: "For two school years I taught coding, robotics and 3D modeling in Lower Mainland elementary schools. As Curriculum Manager at Cloverdale Robotics Learning, I wrote Python, Scratch and Micro:bit programs for more than 25 partner schools.",
        links: [{ href: "/experience", label: "Curriculum work" }],
    },
    {
        title: "QuizNotes",
        body: "There is never enough lesson time for theory, so I built homework that marks itself. QuizNotes covers RCM Levels 5 to 8 and shows piano teachers where each student is stuck before the next lesson.",
        links: [
            { href: "/projects/quiznotes", label: "How it works" },
            { href: "https://www.quiznotes.ca/", label: "Visit QuizNotes", external: true },
        ],
    },
];

const timeline = [
    ...experience.map(({ role, shortRole, start, end, period }) => ({
        name: shortRole || role,
        start,
        end: end || null,
        period,
        kind: "teaching",
    })),
    { name: "QuizNotes", start: "2025-12", end: null, period: "Dec 2025 – Present", kind: "building" },
].sort((a, b) => a.start.localeCompare(b.start));

export function getStaticProps() {
    return { props: { now: new Date().toISOString().slice(0, 7) } };
}

export default function Home({ now }) {
    const [featured, ...others] = [...testimonials].reverse();

    return (
        <Layout title="Daniel Tham - A teacher who builds">
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <h1>A teacher who&nbsp;builds</h1>
                    <Image
                        src="/portrait.webp"
                        alt="Daniel Tham"
                        width={732}
                        height={603}
                        priority
                        sizes="(max-width: 767px) 90vw, 600px"
                    />
                    <div className={styles.intro}>
                        <p>
                            I&apos;m Daniel Tham. I support students in the classroom, teach piano, and make software that helps people learn.
                        </p>
                        <Link href="/contact" className="btn-primary">Get in touch</Link>
                    </div>
                </div>
            </section>

            <section className={styles.work} aria-label="What I do">
                {work.map(({ title, body, links }) => (
                    <article key={title}>
                        <h2>{title}</h2>
                        <p>{body}</p>
                        {links.map(({ href, label, external }) => (
                            <Link key={href} href={href} className="text-link" {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                                {label}
                            </Link>
                        ))}
                    </article>
                ))}
            </section>

            <section className={styles.why}>
                <div>
                    <h2>
                        <span>Teaching shows me the problem.</span> <span>Building lets me fix it.</span>
                    </h2>
                    <p>
                        I have a computer science degree from Simon Fraser University, and I spend my days with young learners. Each side makes the other better: students learn best when they&apos;re making something real, and so do I.
                    </p>
                    <WorkTimeline roles={timeline} now={now} />
                </div>
            </section>

            <section className={styles.quotes} aria-label="Testimonials">
                {[featured, ...others].map(({ name, role, content }) => (
                    <figure key={name}>
                        <blockquote>{content}</blockquote>
                        <figcaption>{name}, {role.toLowerCase()}</figcaption>
                    </figure>
                ))}
            </section>
        </Layout>
    );
}
