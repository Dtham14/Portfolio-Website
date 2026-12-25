import Image from "next/image";

// The coloured band at the top of every inner page. It runs under the fixed nav.
// `art` is an optional illustration that stands on the bottom edge and runs off the right side.
export default function PageHeader({ title, intro, before, art, children }) {
    return (
        <section className={`relative overflow-hidden bg-[#b4c2e7] -mt-24 pt-36 mb-16 ${art ? "md:pt-44 lg:pt-52 lg:pb-32" : "md:pt-44 pb-12 md:pb-16"}`}>
            <div className="relative z-10 max-w-6xl mx-auto px-6">
                {before}
                <h1 className="text-5xl md:text-7xl max-w-[16ch] leading-none">{title}</h1>
                {intro && <p className="text-lg md:text-xl leading-relaxed max-w-2xl mt-6">{intro}</p>}
                {children}
            </div>
            {art && (
                <Image
                    src={art.src}
                    alt={art.alt}
                    width={art.width}
                    height={art.height}
                    priority
                    unoptimized
                    className="block ml-auto mt-10 w-[94%] max-w-xl lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[50vw] lg:max-w-[620px]"
                />
            )}
        </section>
    );
}
