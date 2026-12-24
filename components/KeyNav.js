import { useRef, useState } from "react";
import styles from "../styles/Home.module.css";

// F to B is the one stretch of four white keys with a black key in every gap.
const KEYS = [
    { area: "classroom", label: "Classroom", note: "F", frequency: 349.23 },
    { area: "piano", label: "Piano", note: "G", frequency: 392 },
    { area: "coding", label: "Coding", note: "A", frequency: 440 },
    { area: "software", label: "QuizNotes", note: "B", frequency: 493.88 },
];

function playNote(context, frequency) {
    const now = context.currentTime;
    const gain = context.createGain();
    gain.connect(context.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    // A quieter octave above the note softens the tone.
    [[1, 1], [2, 0.25]].forEach(([multiple, level]) => {
        const oscillator = context.createOscillator();
        const partial = context.createGain();
        oscillator.type = "triangle";
        oscillator.frequency.value = frequency * multiple;
        partial.gain.value = level;
        oscillator.connect(partial).connect(gain);
        oscillator.start(now);
        oscillator.stop(now + 1.25);
    });
}

export default function KeyNav() {
    const audio = useRef(null);
    const [soundOn, setSoundOn] = useState(true);

    const press = (frequency) => {
        if (!soundOn) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audio.current = audio.current || new AudioContext();
        audio.current.resume();
        playNote(audio.current, frequency);
    };

    return (
        <div className={styles.keyboard}>
            <nav aria-label="Areas of work" className={styles.keys}>
                {KEYS.map(({ area, label, note, frequency }) => (
                    <a
                        key={area}
                        href={`#${area}`}
                        className={styles.key}
                        style={{ "--area": `var(--${area})` }}
                        onClick={() => press(frequency)}
                    >
                        <span className={styles.note} aria-hidden="true">{note}</span>
                        {label}
                    </a>
                ))}
            </nav>
            <button type="button" className={styles.sound} aria-pressed={soundOn} onClick={() => setSoundOn(!soundOn)}>
                Key sounds: {soundOn ? "on" : "off"}
            </button>
        </div>
    );
}
