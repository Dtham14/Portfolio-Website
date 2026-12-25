import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import CaseStudy from "../components/CaseStudy";
import { caseStudies } from "../data/caseStudies";

export default function Projects() {
    return (
        <Layout title="Projects - Daniel Tham">
            <PageHeader
                title="Things I've built"
                intro="I love building things, especially when they solve a real problem. Some start in my teaching and others in my hobbies: a practice tool for my piano students, a match tracker that helps League of Legends teams prepare, and a game that lets anyone play through classical music."
            />

            {/* Each project gets its own full-width band, alternating white and pale blue */}
            {caseStudies.map((study, i) => (
                <section key={study.slug} className={`pb-20 md:pb-28 ${i === 0 ? "pt-4" : "pt-20 md:pt-28"} ${i % 2 ? "bg-[#e3e9f6]" : ""}`}>
                    <div className="max-w-6xl mx-auto px-6">
                        <CaseStudy {...study} />
                    </div>
                </section>
            ))}
        </Layout>
    );
}
