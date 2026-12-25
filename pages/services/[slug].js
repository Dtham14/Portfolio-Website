import Link from "next/link";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import { services } from "../../data/services";
import { FaCheck, FaUsers, FaTrophy } from "react-icons/fa";

export function getStaticPaths() {
    return { paths: services.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
    return { props: { slug: params.slug } };
}

export default function ServiceDetail({ slug }) {
    const service = services.find((s) => s.slug === slug);

    return (
        <Layout title={`${service.title} - Daniel Tham`} description={service.shortDescription}>
            <PageHeader title={service.title} art={service.art}>
                <p className="text-xl md:text-2xl mt-6">
                    {service.format}
                    <br />
                    {service.rate}
                </p>
                <a href={service.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                    Book a lesson
                </a>
            </PageHeader>

            {/* Content */}
            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="md:col-span-2 space-y-8">
                            {/* Overview */}
                            <div className="glass-card p-8">
                                <h2 className="text-xl font-semibold mb-4">Overview</h2>
                                <p className="text-[#43506b] leading-relaxed mb-6">
                                    {service.shortDescription}
                                </p>

                                {/* Outcome */}
                                <div className="flex items-start gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                                    <FaTrophy className="text-amber-500 mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-medium text-amber-500 mb-1">Outcome</p>
                                        <p className="text-[#14213d]">{service.outcome}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Curriculum */}
                            <div className="glass-card p-8">
                                <h2 className="text-xl font-semibold mb-6">What You&apos;ll Learn</h2>
                                <div className="space-y-4">
                                    {service.curriculum.map((item, index) => (
                                        <div key={index} className="flex gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                                                <FaCheck className="text-amber-500 text-sm" />
                                            </div>
                                            <div>
                                                <p className="text-[#14213d]">{item}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Ideal For */}
                            <div className="glass-card p-8">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
                                    <FaUsers className="text-amber-500" />
                                    Ideal For
                                </h2>
                                <div className="space-y-3">
                                    {service.idealFor.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-amber-500" />
                                            <p className="text-[#43506b]">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar - Booking */}
                        <div className="md:col-span-1">
                            <div className="glass-card p-8 sticky top-28">
                                <h2 className="text-2xl mb-3">Book a lesson</h2>
                                <p className="text-[#43506b] mb-6">
                                    Sign up through Simusique Studio, where I teach.
                                </p>
                                <a href={service.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                                    Book a lesson
                                </a>
                                <p className="text-[#43506b] mt-6">
                                    Questions about lessons or rates? <Link href="/contact" className="text-link">Send me a message</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    );
}
