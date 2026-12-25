import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import Link from "next/link";
import { experience } from "../data/experience";

function Entry({ aside, title, place, children }) {
    return (
        <article className="grid md:grid-cols-3 gap-x-16 gap-y-2">
            <p className="text-lg text-[#5a6781] md:pt-1.5">{aside}</p>
            <div className="md:col-span-2 max-w-2xl">
                <h2 className="text-2xl md:text-3xl">{title}</h2>
                <p className="text-lg mt-1 mb-4">{place}</p>
                <div className="text-lg text-[#43506b]">{children}</div>
            </div>
        </article>
    );
}

export default function Experience() {
    return (
        <Layout title="Experience & Education - Daniel Tham">
            <PageHeader
                title="Where I've taught"
                intro="My current work supporting students in the classroom and at the piano, the curricula I've built, and the background behind how I teach."
            />

            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6 space-y-16">
                    {experience.map((item) => (
                        <Entry key={item.role} aside={item.period} title={item.role} place={item.org}>
                            <ul className="list-disc pl-5 space-y-2 marker:text-[#8a9ccb]">
                                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                            </ul>
                            {item.curriculumLink && (
                                <Link href={item.curriculumLink} className="text-link mt-4">Piano lessons and curriculum</Link>
                            )}
                        </Entry>
                    ))}
                    <Entry aside="June 2024" title="Bachelor of Science, Computer Science" place="Simon Fraser University, Burnaby, BC">
                        <p>Concentration in Information Systems. It&apos;s the technical foundation behind the coding, robotics, and AI curricula I build.</p>
                    </Entry>
                </div>
            </section>
        </Layout>
    );
}
