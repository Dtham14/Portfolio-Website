import Image from "next/image";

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

// The body of a project's page. Its title, summary and link are in the page header.
export default function CaseStudy({ cover, sections, shots, note }) {
    return (
        <article>
            <Shot {...cover} sizes="(max-width: 1152px) 95vw, 1104px" />

            <div className="grid md:grid-cols-3 gap-x-12 gap-y-8 my-12 md:my-16">
                {sections.map(({ heading, body }) => (
                    <div key={heading}>
                        <h2 className="text-2xl mb-3">{heading}</h2>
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
