// Headings on the Projects page, in order. Each project's `group` is one of these ids.
export const projectGroups = [
    { id: "teaching", heading: "For music teachers" },
    { id: "games", heading: "Games to play" },
    { id: "trackers", heading: "Tools for competitive players" },
];

// Each project has a card on the Projects page and its own page at /projects/<slug>. `link` is optional.
// Every student, player, team and match in the screenshots is made up.
export const caseStudies = [
    {
        slug: "quiznotes",
        group: "teaching",
        title: "QuizNotes",
        summary:
            "Music theory homework that marks itself, for piano teachers with students in RCM Levels 5 to 8.",
        status: "Live, free for students",
        link: { href: "https://www.quiznotes.ca/", label: "Try QuizNotes" },
        builtWith: "Next.js, React and Supabase",
        cover: {
            src: "/projects/quiznotes-roster.webp",
            width: 2000,
            height: 1370,
            alt: "A table of eight students with their score in each of six theory categories, low scores in orange, and the category each student should focus on.",
            caption: "The whole studio on one screen. Scores below the 60% pass mark stand out, and each student gets a category to focus on.",
        },
        sections: [
            {
                heading: "The problem",
                body: "There is never enough lesson time for theory. Worksheets go home, come back half finished, and marking them eats the minutes that should go to playing. Teachers rarely know where a student is stuck until exam results come back.",
            },
            {
                heading: "What it does",
                body: "Teachers assign quizzes that follow the RCM Theory Syllabus (2016 Edition), with one class code and due date for the whole studio. Every attempt gets fresh questions and is marked instantly. There's also a timed 45-minute mock exam.",
            },
            {
                heading: "Who it's for",
                body: "Private piano teachers with RCM students. Students practise free, forever. Studios pay one flat plan after a 14-day trial, no card needed.",
            },
        ],
        shots: [
            {
                src: "/projects/quiznotes-quiz.webp",
                width: 1600,
                height: 1120,
                alt: "A quiz question showing a chord on a treble staff, with four possible answers.",
                caption: "A chord question. Quizzes cover notation, rhythm, scales, intervals, chords and terms.",
            },
            {
                src: "/projects/quiznotes-report.webp",
                width: 1600,
                height: 1120,
                alt: "The top of a monthly report for a student, with overall accuracy, practice days and a bar for each theory topic.",
                caption: "Part of the one-page report that goes home each month in the studio's name.",
            },
        ],
        note: "Students and scores in these screenshots are made up. QuizNotes is an independent study tool and is not affiliated with or endorsed by The Royal Conservatory of Music.",
    },
    {
        slug: "league-of-legends-match-tracker",
        group: "trackers",
        title: "League of Legends Match Tracker",
        summary:
            "A scouting and stats website for League of Legends draft leagues, where captains draft players onto teams and play a season against each other.",
        status: "In private use",
        builtWith: "TypeScript, React, Node, SQLite and the Riot Games API",
        cover: {
            src: "/projects/match-tracker-map.webp",
            width: 2000,
            height: 1543,
            alt: "A match replayed on a map at 19:20, with each player's position and path, kills, towers, and gold for both sides.",
            caption: "Any match can be replayed on a map. Riot records positions once a minute, so the paths in between are estimates.",
        },
        sections: [
            {
                heading: "The problem",
                body: "Before a match, a captain wants to know who they're facing, which champions those players rely on, and which lineup gives their own team the best chance. That means looking up every player one at a time and keeping the season in a spreadsheet.",
            },
            {
                heading: "What it does",
                body: "Paste in a match ID and the site fetches the result, the players and their stats. From there it keeps team and player records, the schedule, trades, and the points each team has left to spend on its lineups.",
            },
            {
                heading: "How it helps",
                body: "Captains can compare two lineups role by role, see each player's most-played champions, and overlay one player's recent games on a single map to spot habits.",
            },
        ],
        shots: [
            {
                src: "/projects/match-tracker-matchup.webp",
                width: 1600,
                height: 1059,
                alt: "Two teams compared role by role, with win rate, damage and most-played champions for each player.",
                caption: "Two lineups compared role by role, with the better number highlighted.",
            },
            {
                src: "/projects/match-tracker-teams.webp",
                width: 1600,
                height: 1059,
                alt: "Team cards showing each roster, player ranks and the points the team has left.",
                caption: "Each team's roster, ranks and remaining points for the season.",
            },
        ],
        note: "Players, teams and matches in these screenshots are made up. League of Legends Match Tracker isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    },
    {
        slug: "maestro-run",
        group: "games",
        title: "Maestro Run",
        summary:
            "A running game set to classical piano music. You guide a maestro down a giant piano, and the gold notes along the way are the melody of the piece.",
        status: "Free to play in your browser",
        link: { href: "https://maestro-run.vercel.app/", label: "Play Maestro Run" },
        builtWith: "TypeScript, Canvas and Web Audio, with no game engine",
        cover: {
            src: "/projects/maestro-run-day.webp",
            width: 1920,
            height: 1080,
            alt: "The maestro runs down a piano-key road through an old town, beside tall black keys with gold and blue notes ahead.",
            caption: "Für Elise, a few seconds in. Black keys are the obstacles, and jumping on top of them earns blue notes.",
        },
        sections: [
            {
                heading: "The idea",
                body: "Most music games ask you to tap along to a song. In Maestro Run the song is the level: the gold notes follow its melody, and each one you catch rings out an octave higher over the piano.",
            },
            {
                heading: "How it plays",
                body: "Switch lanes, jump and roll past the black keys with the arrow keys or by swiping. Each level plays another piece, a little faster than the last. Easy, Normal and Hard set the pace.",
            },
            {
                heading: "What's inside",
                body: "Fifteen pieces by composers including Bach, Mozart, Beethoven, Chopin and Joplin, taken note for note from published scores. There are daily missions, outfits to earn, and links that let a friend race your run.",
            },
        ],
        shots: [
            {
                src: "/projects/maestro-run-night.webp",
                width: 1600,
                height: 900,
                alt: "The same town at night, with the maestro in a blue coat inside a shield bubble and the words Perfect phrase, plus 50.",
                caption: "The midnight look, during In the Hall of the Mountain King.",
            },
            {
                src: "/projects/maestro-run-closet.webp",
                width: 1600,
                height: 900,
                alt: "A screen for choosing the maestro's hair, hat, clothes, skin and what they carry.",
                caption: "Notes you collect unlock new looks for your maestro.",
            },
        ],
    },
    {
        slug: "epic-seven-rta-tracker",
        group: "trackers",
        title: "Epic Seven RTA Tracker",
        summary:
            "A draft coach for Real-Time Arena, the ranked mode in Epic Seven where two players take turns picking and banning heroes before they battle.",
        status: "In private use, by invite only",
        builtWith: "JavaScript, Node, SQLite and Vercel, with no front-end framework",
        cover: {
            src: "/projects/epic-seven-draft.webp",
            width: 2000,
            height: 1445,
            alt: "A draft in progress, with three heroes picked on the left, four on the right, and five suggested heroes in the middle, each with a score and the reasons for it.",
            caption: "The draft helper at pick 8. Each suggestion shows what it adds with your team, against theirs, and from your own record.",
        },
        sections: [
            {
                heading: "The problem",
                body: "Many matches are shaped in the draft, before anyone attacks. The game's official record keeps only your latest 100 matches, and it doesn't tell you which heroes keep beating you or what to pick next.",
            },
            {
                heading: "What it does",
                body: "It saves every ranked match before it drops off the official record, then turns the history into win rates by hero, matchup and pick order. A weekly report says what to work on next.",
            },
            {
                heading: "How it helps",
                body: "A win-chance model trained on more than 100,000 ranked games suggests picks and bans as a draft unfolds. Players can also practise against a simulated opponent, or look up how a real one drafts.",
            },
        ],
        shots: [
            {
                src: "/projects/epic-seven-plan.webp",
                width: 1600,
                height: 1120,
                alt: "A season overview with win rate and points, above a game plan listing heroes to preban, open with, take or ban, and leave out.",
                caption: "The game plan: what to preban, open with and leave out, based on your own results.",
            },
            {
                src: "/projects/epic-seven-matches.webp",
                width: 1600,
                height: 1120,
                alt: "A list of matches marked Victory or Defeat, each showing both teams' heroes, bans, prebans and points gained or lost.",
                caption: "Match history, laid out like the battle record in the game.",
            },
        ],
        note: "The player, opponents' names and match histories in these screenshots are made up. Epic Seven RTA Tracker is an unofficial fan project and is not affiliated with or endorsed by Smilegate. Epic Seven and its artwork belong to Smilegate.",
    },
    {
        slug: "hoshihai-mahjong",
        group: "games",
        title: "Hoshihai Mahjong",
        summary:
            "Mahjong in the browser, with Japanese, Cantonese and Taiwanese rules. New players can learn each style from scratch, then play against the computer or with friends.",
        status: "Free to play in your browser",
        link: { href: "https://dtham14-hoshihai-mahjong.hf.space/", label: "Play Hoshihai" },
        builtWith: "TypeScript, Three.js, Node and Supabase, with no front-end framework",
        cover: {
            src: "/projects/hoshihai-table.webp",
            width: 2000,
            height: 1250,
            alt: "A 3D mahjong table seen from one player's seat, with their hand along the bottom, three opponents around the table, and a button to declare riichi.",
            caption: "A Japanese-style hand. The dots mark discards that leave you one tile from winning, and the yellow button declares riichi.",
        },
        sections: [
            {
                heading: "The idea",
                body: "Mahjong is really a family of games. The tiles look alike, but the size of a hand, the scoring and even the words you call out change from one style to the next. Hoshihai puts three of them at one table.",
            },
            {
                heading: "How you learn",
                body: "Each style has five short lessons, from reading the tiles to scoring a hand, then a real hand to play. After that come daily hands, endless practice puzzles and a 60-second challenge.",
            },
            {
                heading: "How it plays",
                body: "Play three computer opponents at easy, normal or hard. They see only what a player in their seat would see. Or share a four-letter table code with friends, and the computer fills any empty seats.",
            },
        ],
        shots: [
            {
                src: "/projects/hoshihai-lesson.webp",
                width: 1600,
                height: 1000,
                alt: "A lesson where a character named Mei-Lin explains the Dots suit, with the nine Dots tiles laid out in order below.",
                caption: "The first lesson introduces the tiles, with the words players use for them.",
            },
            {
                src: "/projects/hoshihai-characters.webp",
                width: 1600,
                height: 1000,
                alt: "A screen for choosing one of eight illustrated characters, with tabs for colours, accessories, table and tiles, and effects.",
                caption: "Eight characters to play as, with outfits, tables and tile backs to change.",
            },
        ],
    },
];
