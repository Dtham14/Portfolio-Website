import { useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import { services } from "../../data/services";
import { FaCheck, FaArrowLeft, FaUsers, FaClock, FaTrophy } from "react-icons/fa";
import emailjs from "emailjs-com";

export function getStaticPaths() {
    return { paths: services.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
    return { props: { slug: params.slug } };
}

export default function ServiceDetail({ slug }) {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const service = services.find((s) => s.slug === slug);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const templateParams = {
            name: formData.name,
            email: formData.email,
            message: `Service: ${service?.title}\n\n${formData.message}`,
        };

        emailjs
            .send("service_qn47yxf", "template_gao1j2o", templateParams, "94QOsJNGIn1cs52UV")
            .then(() => {
                setSubmitted(true);
                setFormData({ name: "", email: "", message: "" });
            })
            .catch((err) => {
                console.error("Email error:", err);
                const detail = process.env.NODE_ENV === "development" ? ` (${err?.status ?? ""} ${err?.text ?? err})` : "";
                setError("Sorry, the request didn't go through. Please email me directly at decodewithdaniel@gmail.com." + detail);
            })
            .finally(() => setLoading(false));
    };

    return (
        <Layout title={`${service.title} - Daniel Tham`} description={service.shortDescription} area="piano">
            {/* Header */}
            <section className="py-16 relative overflow-hidden">

                <div className="relative max-w-4xl mx-auto px-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-[#5a6781] hover:text-amber-500 transition-colors mb-8"
                    >
                        <FaArrowLeft className="text-xs" />
                        Back to Home
                    </Link>

                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                        <div className="w-20 h-20 rounded-lg bg-amber-500/10 flex items-center justify-center">
                            <service.icon className="text-4xl text-amber-500" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-2">{service.title}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-[#43506b]">
                                <span className="text-2xl font-bold text-amber-500">{service.rate}</span>
                                <span className="px-3 py-1 bg-[#d5ddea] rounded-full">{service.format}</span>
                            </div>
                            <a href="#ask" className="btn-primary mt-5 md:hidden">Ask about lessons</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="pb-24">
                <div className="max-w-4xl mx-auto px-6">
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

                        {/* Sidebar - Booking Form */}
                        <div className="md:col-span-1">
                            <div id="ask" className="glass-card p-6 sticky top-28 scroll-mt-28">
                                <h3 className="text-lg font-semibold mb-4">Ask about lessons</h3>
                                {submitted ? (
                                    <div className="text-center py-8">
                                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                            <FaCheck className="text-xl text-green-500" />
                                        </div>
                                        <h4 className="font-semibold mb-2">Request Sent!</h4>
                                        <p className="text-sm text-[#43506b] mb-4">
                                            I&apos;ll get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="text-sm text-amber-500 hover:text-amber-400"
                                        >
                                            Send another request
                                        </button>
                                    </div>
                                ) : (
                                    <form className="space-y-4" onSubmit={handleSubmit}>
                                        <div>
                                            <label htmlFor="lesson-name" className="block text-sm text-[#43506b] mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                id="lesson-name"
                                                name="name"
                                                required
                                                className="input-field"
                                                autoComplete="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="lesson-email" className="block text-sm text-[#43506b] mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                id="lesson-email"
                                                name="email"
                                                required
                                                className="input-field"
                                                autoComplete="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="lesson-message" className="block text-sm text-[#43506b] mb-2">
                                                Message / Preferred Schedule
                                            </label>
                                            <textarea
                                                id="lesson-message"
                                                name="message"
                                                required
                                                rows="4"
                                                className="input-field resize-none"
                                                placeholder="Your child's age, experience so far, and days that work"
                                                value={formData.message}
                                                onChange={handleChange}
                                            ></textarea>
                                        </div>
                                        {error && (
                                            <p className="text-sm text-red-600" role="alert">{error}</p>
                                        )}
                                        <button type="submit" className="btn-primary w-full" disabled={loading}>
                                            {loading ? "Sending..." : "Send Request"}
                                        </button>
                                    </form>
                                )}

                                <div className="mt-6 pt-6 border-t border-[#d5ddea]">
                                    <p className="text-xs text-[#5a6781] text-center">
                                        The first consultation is free.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    );
}
