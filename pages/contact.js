import { useState } from "react";
import Layout from "../components/Layout";
import emailjs from "emailjs-com";
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaCheck } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        emailjs
            .send(
                "service_qn47yxf",
                "template_gao1j2o",
                formData,
                "94QOsJNGIn1cs52UV"
            )
            .then(
                (result) => {
                    console.log("Email sent:", result.text);
                    setSubmitted(true);
                    setFormData({ name: "", email: "", message: "" });
                },
                (err) => {
                    console.error("Email error:", err?.text || err);
                    const detail = process.env.NODE_ENV === "development" ? ` (${err?.status ?? ""} ${err?.text ?? err})` : "";
                    setError("Sorry, the message didn't go through. Please email me directly at decodewithdaniel@gmail.com." + detail);
                }
            )
            .finally(() => setLoading(false));
    };

    return (
        <Layout title="Contact - Daniel Tham">
            {/* Header */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
                </div>

                <div className="relative max-w-6xl mx-auto px-6 text-center">
                    <span className="badge mb-4">Contact</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Let&apos;s <span className="text-gradient">Connect</span>
                    </h1>
                    <p className="text-lg text-[#6b5d4c] leading-relaxed max-w-2xl mx-auto">
                        Piano lessons for your child, QuizNotes for your studio, or just a question. Send me a note and I&apos;ll get back to you within a day or so.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Contact Info */}
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                                <p className="text-[#6b5d4c] leading-relaxed">
                                    I&apos;m based in the Lower Mainland and teach piano in person at Simusique Studio in Coquitlam. If you run a piano studio and want to try QuizNotes with your students, I&apos;m happy to help you get set up.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                                        <FaEnvelope className="text-amber-500" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Email</h3>
                                        <a
                                            href="mailto:decodewithdaniel@gmail.com"
                                            className="text-[#6b5d4c] hover:text-amber-500 transition-colors"
                                        >
                                            decodewithdaniel@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                                        <FaMapMarkerAlt className="text-amber-500" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium mb-1">Location</h3>
                                        <p className="text-[#6b5d4c]">
                                            Lower Mainland, BC
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-[#e7dac3]">
                                <h3 className="font-medium mb-4">Connect on Social</h3>
                                <div className="flex gap-3">
                                    <a
                                        href="https://github.com/Dtham14"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-[#fffdf7] border border-[#e7dac3] flex items-center justify-center text-[#6b5d4c] hover:text-amber-500 hover:border-amber-500 transition-all"
                                        aria-label="GitHub"
                                    >
                                        <FaGithub className="text-xl" />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/dtham14/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-[#fffdf7] border border-[#e7dac3] flex items-center justify-center text-[#6b5d4c] hover:text-amber-500 hover:border-amber-500 transition-all"
                                        aria-label="LinkedIn"
                                    >
                                        <FaLinkedin className="text-xl" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <div className="glass-card p-8 md:p-10">
                                {submitted ? (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                                            <FaCheck className="text-3xl text-green-500" />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                        <p className="text-[#6b5d4c] mb-6">
                                            Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="btn-secondary"
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm text-[#6b5d4c] mb-2" htmlFor="name">
                                                    Your Name
                                                </label>
                                                <input
                                                    className="input-field"
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    placeholder="John Doe"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm text-[#6b5d4c] mb-2" htmlFor="email">
                                                    Email Address
                                                </label>
                                                <input
                                                    className="input-field"
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    placeholder="john@example.com"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-[#6b5d4c] mb-2" htmlFor="message">
                                                Your Message
                                            </label>
                                            <textarea
                                                className="input-field resize-none"
                                                id="message"
                                                name="message"
                                                rows="6"
                                                placeholder="Tell me about your child, their experience so far, and what you're hoping for..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            ></textarea>
                                        </div>

                                        {error && (
                                            <p className="text-sm text-red-600" role="alert">{error}</p>
                                        )}
                                        <button
                                            type="submit"
                                            className="btn-primary w-full sm:w-auto"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                    </svg>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <FaPaperPlane className="text-sm" />
                                                    Send Message
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ or Quick Info */}
            <section className="pb-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="glass-card p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent" />

                        <div className="relative grid md:grid-cols-3 gap-8 text-center">
                            <div>
                                <h3 className="text-3xl font-bold text-gradient mb-2">~24h</h3>
                                <p className="text-[#6b5d4c]">I usually reply within a day</p>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gradient mb-2">Free</h3>
                                <p className="text-[#6b5d4c]">First piano lesson consultation</p>
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gradient mb-2">In person</h3>
                                <p className="text-[#6b5d4c]">Lessons at Simusique Studio, Coquitlam</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
