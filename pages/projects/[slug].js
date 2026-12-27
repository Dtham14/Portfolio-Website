import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import CaseStudy from "../../components/CaseStudy";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import { caseStudies, projectGroups } from "../../data/caseStudies";

// Same order as the Projects page, so "Next project" follows what visitors saw there.
const ordered = projectGroups.flatMap(({ id }) => caseStudies.filter(({ group }) => group === id));

export function getStaticPaths() {
    return { paths: ordered.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
    return { props: { slug: params.slug } };
}

export default function Project({ slug }) {
    const index = ordered.findIndex((study) => study.slug === slug);
    const study = ordered[index];
    const next = ordered[(index + 1) % ordered.length];

    return (
        <Layout title={`${study.title} - Daniel Tham`} description={study.summary}>
            <PageHeader
                title={study.title}
                intro={study.summary}
                before={
                    <Link href="/projects" className="inline-flex items-center gap-2 mb-6 font-medium hover:underline underline-offset-4">
                        <FaArrowLeft className="text-xs" />
                        All projects
                    </Link>
                }
            >
                <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                    <dt className="text-[#43506b]">Status</dt>
                    <dd>{study.status}</dd>
                    <dt className="text-[#43506b]">Built with</dt>
                    <dd>{study.builtWith}</dd>
                </dl>
                {study.link && (
                    <a href={study.link.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                        {study.link.label}
                        <FaExternalLinkAlt className="text-xs" />
                    </a>
                )}
            </PageHeader>

            <div className="max-w-6xl mx-auto px-6 pb-20 md:pb-28">
                <CaseStudy {...study} />

                <nav aria-label="More projects" className="mt-16 md:mt-20 pt-8 border-t border-[#d5ddea] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
                    <Link href="/projects" className="text-link">All projects</Link>
                    <Link href={`/projects/${next.slug}`} className="inline-flex items-baseline gap-3 font-display font-semibold text-2xl hover:underline underline-offset-4">
                        <span>Next: {next.title}</span>
                        <FaArrowRight className="text-base shrink-0" />
                    </Link>
                </nav>
            </div>
        </Layout>
    );
}
