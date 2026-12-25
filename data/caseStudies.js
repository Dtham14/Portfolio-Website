// Projects shown on the Projects page with screenshots. `link` is optional.
// Every player, team and match in the Match Tracker screenshots is made up.
export const caseStudies = [
    {
        slug: "league-of-legends-match-tracker",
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
];
