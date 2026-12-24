import Image from "next/image";
import Link from "next/link";
import KeyNav from "../components/KeyNav";
import Layout from "../components/Layout";
import LedGrid from "../components/LedGrid";
import Staff from "../components/Staff";
import TheoryQuestion from "../components/TheoryQuestion";
import { testimonials } from "../data/testimonials";
import styles from "../styles/Home.module.css";

// Marks where a real photo should go. Hidden on the production site.
function PhotoNote({ children }) {
    if (process.env.SHOW_PHOTO_NOTES !== "true") return null;
    return <p className={styles.photoNote}>Photo needed: {children}</p>;
}

function Area({ id, title, link, exhibit, children }) {
    return (
        <section id={id} className={styles.area} style={{ "--area": `var(--${id})` }} aria-labelledby={`${id}-title`}>
            <div className={styles.areaText}>
                <h2 id={`${id}-title`}>{title}</h2>
                {children}
                {link}
            </div>
            <div className={styles.exhibit}>{exhibit}</div>
        </section>
    );
}

export default function Home() {
    return (
        <Layout title="Daniel Tham - A teacher who builds">
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <div className={styles.intro}>
                        <h1>A teacher who builds</h1>
                        <p>
                            I&apos;m Daniel Tham. I support students in the classroom, teach piano, and make software that helps people learn.
                        </p>
                    </div>
                    <div className={styles.portrait}>
                        <Image src="/profile-image.jpg" alt="Daniel Tham" width={800} height={800} priority sizes="(max-width: 767px) 300px, 520px" />
                    </div>
                    <KeyNav />
                </div>
            </section>

            <div className={styles.areas}>
                <Area
                    id="classroom"
                    title="In the classroom"
                    link={<Link href="/experience">See my teaching experience</Link>}
                    exhibit={
                        <>
                            <div className={styles.tiles} aria-hidden="true">
                                {[...Array(12)].map((_, i) => <span key={i} />)}
                            </div>
                            <PhotoNote>you with a classroom activity or student project</PhotoNote>
                        </>
                    }
                >
                    <p>
                        I&apos;m an Education Assistant at a CISVA elementary school. I support students with Individualized Education Plans and help the classroom teacher keep the day running.
                    </p>
                </Area>

                <Area
                    id="piano"
                    title="At the piano"
                    link={<Link href="/services/piano-lessons">See piano lessons and rates</Link>}
                    exhibit={
                        <>
                            <Staff className={styles.staff} />
                            <p>The four keys at the top of this page, written as a student would read them.</p>
                            <PhotoNote>you teaching or playing</PhotoNote>
                        </>
                    }
                >
                    <p>
                        I teach one-on-one lessons to kids ages 4 to 12 at Simusique Studio in Coquitlam. Beginners start with Faber Piano Adventures, then move into the RCM curriculum.
                    </p>
                </Area>

                <Area
                    id="coding"
                    title="Teaching kids to code"
                    link={<Link href="/experience">See the curriculum work</Link>}
                    exhibit={
                        <>
                            <LedGrid />
                            <PhotoNote>a page from one of your student handbooks</PhotoNote>
                        </>
                    }
                >
                    <p>
                        For two school years I taught coding, robotics and 3D modeling in Lower Mainland elementary schools. As Curriculum Manager at Cloverdale Robotics Learning, I wrote Python, Scratch and Micro:bit programs for more than 25 partner schools.
                    </p>
                </Area>

                <Area
                    id="software"
                    title="Building QuizNotes"
                    link={
                        <span className={styles.links}>
                            <a href="https://www.quiznotes.ca/" target="_blank" rel="noopener noreferrer">Try QuizNotes</a>
                            <Link href="/projects">See how it works</Link>
                        </span>
                    }
                    exhibit={
                        <>
                            <TheoryQuestion />
                            <PhotoNote>a QuizNotes screenshot, such as the class roster</PhotoNote>
                        </>
                    }
                >
                    <p>
                        There is never enough lesson time for theory, so I built homework that marks itself. QuizNotes covers RCM Levels 5 to 8 and shows piano teachers where each student is stuck before the next lesson.
                    </p>
                </Area>
            </div>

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

            <section className={styles.paths} aria-labelledby="paths-title">
                <h2 id="paths-title">What are you looking for?</h2>
                <ul>
                    <li>
                        <Link href="/services/piano-lessons" style={{ "--area": "var(--piano)" }}>
                            <strong>Piano lessons for my child</strong>
                            <span>Ages 4 to 12, in person in Coquitlam</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/experience" style={{ "--area": "var(--coding)" }}>
                            <strong>An educator for our school</strong>
                            <span>Classroom support, coding and curriculum</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/projects" style={{ "--area": "var(--software)" }}>
                            <strong>Theory homework for my studio</strong>
                            <span>QuizNotes, for RCM Levels 5 to 8</span>
                        </Link>
                    </li>
                </ul>
                <p>
                    Something else? <Link href="/contact">Send me a message</Link>
                </p>
            </section>
        </Layout>
    );
}
