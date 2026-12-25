import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

// Opens the full-size screenshot, since small text in it can't be read on a phone.
function Shot({ src, width, height, alt, caption, sizes }) {
    return (
        <figure>
            <a href={src} target="_blank" rel="noopener noreferrer" className="block border border-[#d5ddea] rounded overflow-hidden hover:border-[#14213d] transition-colors">
                <Image src={src} width={width} height={height} alt={alt} sizes={sizes} className="w-full h-auto" />
            </a>
            <figcaption className="mt-3 text-[#5a6781] max-w-2xl">{caption}</figcaption>
        </figure>
    );
}

export default function CaseStudy({ slug, title, summary, status, link, builtWith, cover, sections, shots, note }) {
    return (
        <article id={slug} className="scroll-mt-28">
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-6 mb-10 md:mb-12">
                <h2 className="text-4xl md:text-5xl leading-none">{title}</h2>
                <div>
                    <p className="text-lg md:text-xl leading-relaxed">{summary}</p>
                    <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                        <dt className="text-[#5a6781]">Status</dt>
                        <dd>{status}</dd>
                        <dt className="text-[#5a6781]">Built with</dt>
                        <dd>{builtWith}</dd>
                    </dl>
                    {link && (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                            {link.label}
                            <FaExternalLinkAlt className="text-xs" />
                        </a>
                    )}
                </div>
            </div>

            <Shot {...cover} sizes="(max-width: 1152px) 95vw, 1104px" />

            <div className="grid md:grid-cols-3 gap-x-12 gap-y-8 my-12 md:my-16">
                {sections.map(({ heading, body }) => (
                    <div key={heading}>
                        <h3 className="text-2xl mb-3">{heading}</h3>
                        <p className="text-[#43506b]">{body}</p>
                    </div>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {shots.map((shot) => (
                    <Shot key={shot.src} {...shot} sizes="(max-width: 767px) 95vw, 536px" />
                ))}
            </div>

            {note && <p className="mt-8 text-sm text-[#5a6781] max-w-3xl">{note}</p>}
        </article>
    );
}
