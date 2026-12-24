import { useState } from "react";
import styles from "../styles/Home.module.css";

const HEART = "0101011111111110111000100";

// A micro:bit's 5x5 display.
export default function LedGrid() {
    const [lights, setLights] = useState(HEART);

    const toggle = (index) =>
        setLights([...lights].map((on, i) => (i === index ? String(1 - on) : on)).join(""));

    return (
        <div className={styles.ledPanel}>
            <div className={styles.leds} role="group" aria-label="Micro:bit lights">
                {[...lights].map((on, i) => (
                    <button
                        key={i}
                        type="button"
                        className={styles.led}
                        aria-pressed={on === "1"}
                        aria-label={`Row ${Math.floor(i / 5) + 1}, column ${(i % 5) + 1}`}
                        onClick={() => toggle(i)}
                    />
                ))}
            </div>
            <p>A micro:bit has 25 lights. Tap them to draw something.</p>
            <div className={styles.ledActions}>
                <button type="button" onClick={() => setLights("0".repeat(25))}>Clear</button>
                <button type="button" onClick={() => setLights(HEART)}>Reset heart</button>
            </div>
        </div>
    );
}
