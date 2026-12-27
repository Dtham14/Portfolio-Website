import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import ProjectCard from "../../components/ProjectCard";
import { caseStudies, projectGroups } from "../../data/caseStudies";

const groups = projectGroups
    .map((group) => ({ ...group, projects: caseStudies.filter((study) => study.group === group.id) }))
    .filter(({ projects }) => projects.length > 0);

export default function Projects() {
    return (
        <Layout title="Projects - Daniel Tham">
            <PageHeader
                title="Things I've built"
                intro="I love building things, especially when they solve a real problem. Some start in my teaching and others in my hobbies: a practice tool for my piano students, a match tracker that helps League of Legends teams prepare, and a game that lets anyone play through classical music."
            />

            {/* Each group gets its own full-width band, alternating white and pale blue */}
            {groups.map(({ id, heading, projects }, i) => (
                <section key={id} aria-labelledby={id} className={`pb-16 md:pb-24 ${i === 0 ? "" : "pt-16 md:pt-24"} ${i % 2 ? "bg-[#e3e9f6]" : ""}`}>
                    <div className="max-w-6xl mx-auto px-6">
                        <h2 id={id} className="text-3xl md:text-4xl mb-8 md:mb-10">{heading}</h2>
                        <div className={projects.length > 1 ? "grid md:grid-cols-2 gap-x-12 gap-y-14" : ""}>
                            {projects.map((project) => (
                                <ProjectCard key={project.slug} {...project} wide={projects.length === 1} />
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            <p className="max-w-6xl mx-auto px-6 pt-8 pb-12 text-sm text-[#5a6781]">
                Students, players, teams and matches in these screenshots are made up. Trademark notices are on each project&apos;s page.
            </p>
        </Layout>
    );
}
