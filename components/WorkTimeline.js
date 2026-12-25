import styles from "../styles/WorkTimeline.module.css";

const months = (yearMonth) => {
    const [year, month] = yearMonth.split("-").map(Number);
    return year * 12 + month - 1;
};

// `now` is "YYYY-MM". Roles without an end date run up to it.
export default function WorkTimeline({ roles, now }) {
    const start = Math.min(...roles.map((role) => months(role.start)));
    const end = months(now) + 1;
    const position = (month) => ((month - start) / (end - start)) * 100;

    const years = [];
    for (let year = Math.ceil(start / 12); year * 12 < end; year++) years.push(year);

    return (
        <div className={styles.timeline}>
            <ul className={styles.key} aria-hidden="true">
                <li>Teaching</li>
                <li data-kind="building">Building</li>
            </ul>
            <div className={styles.chart}>
                {years.map((year) => (
                    <span key={year} className={styles.year} style={{ left: `${position(year * 12)}%` }} aria-hidden="true">
                        {year}
                    </span>
                ))}
                <ol>
                    {roles.map(({ name, start: from, end: to, period, kind }) => {
                        const left = position(months(from));
                        const right = 100 - (to ? position(months(to) + 1) : 100);
                        // Late starters are labelled from the right so the text has room.
                        const label = left > 40 ? { right: `${right}%`, textAlign: "right" } : { left: `${left}%` };
                        return (
                            <li key={name}>
                                <span className={styles.label} style={label}>
                                    <strong>{name}</strong> <span>{period}</span>
                                </span>
                                <span className={styles.bar} data-kind={kind} style={{ left: `${left}%`, right: `${right}%` }} />
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
