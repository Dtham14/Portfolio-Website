import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import { testimonials } from "../data/testimonials";
import styles from "../styles/Home.module.css";

const work = [
    {
        title: "Classroom support",
        body: "I'm an Education Assistant at a CISVA elementary school. I support students with Individualized Education Plans and help the classroom teacher keep the day running.",
        links: [{ href: "/experience", label: "Teaching experience" }],
    },
    {
        title: "Piano lessons",
        body: "I teach one-on-one lessons to kids ages 4 to 12 at Simusique Studio in Coquitlam. Beginners start with Faber Piano Adventures, then move into the RCM curriculum.",
        links: [{ href: "/services/piano-lessons", label: "Lessons and rates" }],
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
            { href: "/projects", label: "How it works" },
            { href: "https://www.quiznotes.ca/", label: "Visit QuizNotes", external: true },
        ],
    },
];

export default function Home() {
    return (
        <Layout title="Daniel Tham - A teacher who builds">
            <section className={styles.hero}>
                <div>
                    <h1>A teacher who builds</h1>
                    <p>
                        I&apos;m Daniel Tham. I support students in the classroom, teach piano, and make software that helps people learn.
                    </p>
                    <Link href="/contact" className="btn-primary">Get in touch</Link>
                </div>
                <Image
                    src="/profile-image.jpg"
                    alt="Daniel Tham"
                    width={800}
                    height={800}
                    priority
                    sizes="(max-width: 767px) 100vw, 440px"
                />
            </section>

            <section className={styles.work} aria-labelledby="work-title">
                <h2 id="work-title">What I do</h2>
                {work.map(({ title, body, links }) => (
                    <article key={title}>
                        <h3>{title}</h3>
                        <div>
                            <p>{body}</p>
                            {links.map(({ href, label, external }) => (
                                <Link key={href} href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </article>
                ))}
            </section>

            <section className={styles.why}>
                <div>
                    <h2>Teaching shows me the problem. Building lets me fix it.</h2>
                    <p>
                        I have a computer science degree from Simon Fraser University, and I spend my days with young learners. Each side makes the other better: students learn best when they&apos;re making something real, and so do I.
                    </p>
                </div>
            </section>

            <section className={styles.quotes} aria-labelledby="quotes-title">
                <h2 id="quotes-title">From coding and STEM classes</h2>
                <div>
                    {testimonials.map(({ name, role, content }) => (
                        <figure key={name}>
                            <blockquote>{content}</blockquote>
                            <figcaption>{name}, {role.toLowerCase()}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        </Layout>
    );
}
