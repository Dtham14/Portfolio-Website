import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

// One project on the Projects page. The title's link covers the whole card, and `link` sits above it.
// `wide` puts the text beside the screenshot, for a group with a single project.
export default function ProjectCard({ slug, title, summary, status, link, cover, wide }) {
    return (
        <article id={slug} className={`group relative scroll-mt-28 ${wide ? "grid md:grid-cols-2 gap-x-12 gap-y-6 items-center" : "flex flex-col gap-6"}`}>
            <div className="relative aspect-[16/10] border border-[#d5ddea] rounded overflow-hidden group-hover:border-[#14213d] transition-colors">
                <Image src={cover.src} alt="" fill sizes="(max-width: 767px) 95vw, 528px" className="object-cover object-top" />
            </div>
            <div className={wide ? "" : "flex flex-1 flex-col items-start"}>
                <h3 className="text-2xl md:text-3xl">
                    <Link href={`/projects/${slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-[3px] decoration-[#b4c2e7] underline-offset-[6px]">
                        {title}
                    </Link>
                </h3>
                <p className="mt-3 text-[#43506b]">{summary}</p>
                <p className="mt-3 text-[#5a6781]">{status}</p>
                {/* mt-auto lines up the buttons of cards side by side, whatever the length of their text */}
                {link && (
                    <div className="mt-auto pt-5">
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn-primary relative z-10">
                            {link.label}
                            <FaExternalLinkAlt className="text-xs" />
                        </a>
                    </div>
                )}
            </div>
        </article>
    );
}
