// The coloured band at the top of every inner page. It runs under the fixed nav.
export default function PageHeader({ title, intro, before, children }) {
    return (
        <section className="bg-[#b4c2e7] -mt-24 pt-36 md:pt-44 pb-12 md:pb-16 mb-16">
            <div className="max-w-6xl mx-auto px-6">
                {before}
                <h1 className="text-5xl md:text-7xl max-w-[16ch] leading-none">{title}</h1>
                {intro && <p className="text-lg md:text-xl leading-relaxed max-w-2xl mt-6">{intro}</p>}
                {children}
            </div>
        </section>
    );
}
