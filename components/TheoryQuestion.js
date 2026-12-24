import { useState } from "react";
import styles from "../styles/Home.module.css";

const OPTIONS = ["Perfect 4th", "Perfect 5th", "Major 6th"];
const ANSWER = "Perfect 5th";

export default function TheoryQuestion() {
    const [choice, setChoice] = useState(null);

    return (
        <div className={styles.question}>
            <h3>Which interval is C up to G?</h3>
            <div className={styles.options}>
                {OPTIONS.map((option) => (
                    <button
                        key={option}
                        type="button"
                        aria-pressed={choice === option}
                        data-result={choice === option ? (option === ANSWER ? "right" : "wrong") : undefined}
                        onClick={() => setChoice(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
            <p role="status">
                {choice === null && "Pick an answer and it's marked right away."}
                {choice === ANSWER && "Correct. C, D, E, F, G: five letter names, seven semitones."}
                {choice !== null && choice !== ANSWER && "Not quite. Count the letter names from C to G, including both ends."}
            </p>
        </div>
    );
}
