import { FaMusic } from "react-icons/fa";

export const services = [
    {
        slug: "piano-lessons",
        title: "Piano Lessons",
        category: "current",
        shortDescription:
            "1-on-1, in-person piano lessons for young learners ages 4–12 at Simusique Studio in Coquitlam, BC. Lessons follow the Royal Conservatory of Music (RCM) curriculum and the Faber Piano Adventures method books.",
        curriculum: [
            "Faber Piano Adventures method books for beginners: note reading, rhythm, and keyboard fundamentals",
            "RCM Piano Syllabus repertoire, technique, and etudes as students progress",
            "Scales, chords, and finger exercises built into every lesson",
            "Ear training and sight reading",
            "Music theory that keeps pace with each student's level",
            "Preparation for RCM exams, recitals, and performances"
        ],
        idealFor: [
            "Beginners ages 4–12",
            "Students working toward RCM piano exams",
            "Parents looking for a patient, structured in-person teacher"
        ],
        art: {
            src: "/piano-outline.svg",
            alt: "Line drawing of Daniel playing a grand piano",
            width: 1152,
            height: 883,
        },
        icon: FaMusic,
        rate: "Rates depend on the student's level",
        bookingUrl: "https://www.simusique.ca/sign-up-for-a-class",
        format: "In-person at Simusique Studio, Coquitlam, BC",
        outcome: "Steady progress through the RCM and Faber levels, and growing confidence at the piano",
    },
];
