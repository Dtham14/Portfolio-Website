// F, G, A and B on a treble staff: the same four notes as the homepage keys.
// Clef outline from Bravura (SIL Open Font License).
const CLEF =
    "M30.1 -33.2C29.9 -34.2 30.1 -34.2 30.6 -34.7C39.2 -42.8 45.8 -53.0 45.8 -65.2C45.8 -72.2 43.8 -79.0 40.6 -83.8C39.4 -85.6 37.3 -87.8 36.4 -87.8C35.3 -87.8 32.8 -85.8 31.2 -84.0C25.3 -77.4 23.4 -67.4 23.4 -59.1C23.4 -54.5 23.9 -49.3 24.5 -46.0C24.6 -45.0 24.7 -44.9 23.8 -44.1C12.2 -34.6 0.0 -23.1 0.0 -7.0C0.0 7.0 9.5 20.2 29.1 20.2C31.0 20.2 33.0 20.0 34.6 19.7C35.5 19.5 35.7 19.4 35.8 20.4C36.8 25.8 38.0 32.7 38.0 36.5C38.0 48.3 30.0 49.8 25.3 49.8C21.0 49.8 18.9 48.5 18.9 47.4C18.9 46.9 19.6 46.6 21.4 46.1C23.9 45.4 26.8 43.2 26.8 38.6C26.8 34.2 24.0 30.4 19.1 30.4C13.8 30.4 10.6 34.6 10.6 39.6C10.6 44.8 13.7 52.6 25.8 52.6C31.1 52.6 41.5 50.2 41.5 36.6C41.5 32.1 40.1 24.5 39.2 19.5C39.0 18.6 39.1 18.6 40.2 18.2C48.3 15.0 53.7 8.2 53.7 -0.9C53.7 -11.1 46.2 -20.2 34.4 -20.2C32.3 -20.2 32.3 -20.2 32.1 -21.6ZM37.6 -75.4C40.2 -75.4 42.4 -73.3 42.4 -68.9C42.4 -60.0 34.8 -52.8 28.5 -47.3C27.9 -46.8 27.6 -46.9 27.4 -47.9C27.1 -50.0 27.0 -52.7 27.0 -55.3C27.0 -67.8 32.7 -75.4 37.6 -75.4ZM28.9 -21.0C29.1 -19.4 29.1 -19.5 27.7 -19.0C20.6 -16.6 16.1 -10.3 16.1 -3.5C16.1 3.7 19.8 8.8 25.3 10.6C25.9 10.9 26.9 11.1 27.4 11.1C28.1 11.1 28.4 10.7 28.4 10.2C28.4 9.7 27.8 9.4 27.2 9.2C23.8 7.8 21.4 4.3 21.4 0.6C21.4 -3.9 24.6 -7.4 29.4 -8.7C30.7 -9.0 30.9 -9.0 31.0 -8.1L35.0 15.8C35.2 16.6 35.1 16.6 33.9 16.9C32.6 17.1 31.0 17.3 29.4 17.3C15.4 17.3 6.4 9.5 6.4 -1.6C6.4 -6.3 7.2 -12.6 13.8 -20.2C18.6 -25.5 22.3 -28.5 26.1 -31.5C26.9 -32.2 27.0 -32.1 27.2 -31.2ZM34.4 -8.2C34.2 -9.2 34.3 -9.4 35.3 -9.4C41.8 -8.8 47.1 -3.4 47.1 3.7C47.1 8.7 44.1 12.8 39.6 15.0C38.6 15.5 38.5 15.5 38.3 14.6Z";

const LINE_GAP = 20;
const BOTTOM_LINE = 130;
const NOTES = [
    { name: "F", step: 1 },
    { name: "G", step: 2 },
    { name: "A", step: 3 },
    { name: "B", step: 4 },
];

export default function Staff({ className }) {
    return (
        <svg className={className} viewBox="0 0 440 210" role="img" aria-label="The notes F, G, A and B on a treble staff">
            {[0, 1, 2, 3, 4].map((line) => (
                <path key={line} d={`M10 ${BOTTOM_LINE - line * LINE_GAP}H430`} stroke="currentColor" strokeWidth="1.5" />
            ))}
            <path d={CLEF} transform={`translate(18 ${BOTTOM_LINE - LINE_GAP})`} fill="currentColor" />
            {NOTES.map(({ name, step }, i) => {
                const x = 135 + i * 82;
                const y = BOTTOM_LINE - (step * LINE_GAP) / 2;
                return (
                    <g key={name}>
                        <ellipse cx={x} cy={y} rx="13" ry="9" transform={`rotate(-20 ${x} ${y})`} fill="currentColor" />
                        <path d={`M${x + 11.5} ${y - 4}V${y - 68}`} stroke="currentColor" strokeWidth="2.5" />
                        <text x={x} y="198" textAnchor="middle" fontSize="20" fontWeight="600" fill="currentColor">
                            {name}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
