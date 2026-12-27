# Daniel Tham Portfolio

Personal site for Daniel Tham: Education Assistant, piano teacher, and developer based in the Lower Mainland, BC. I teach piano using the RCM and Faber Piano Adventures curricula, and I built [QuizNotes](https://www.quiznotes.ca/), auto-graded RCM theory homework for piano studios.

## Features

- **One-colour theme** - Navy type on white and the pale blue from the portrait
- **Responsive Design** - Fully mobile-friendly
- **Projects** - QuizNotes, League of Legends Match Tracker, Maestro Run, Epic Seven RTA Tracker and Hoshihai Mahjong
- **Piano Lessons** - RCM and Faber Piano Adventures, in person in Coquitlam
- **Blog** - Articles on AI, education, and technology
- **Contact Form** - EmailJS integration for direct messaging

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- [EmailJS](https://www.emailjs.com/) - Email functionality

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── components/       # React components
│   └── Layout.js     # Main layout with nav and footer
├── data/             # Data files
│   ├── blogposts.js  # Blog content
│   ├── caseStudies.js # Projects, their groups and screenshots
│   └── services.js   # Services data
├── pages/            # Next.js pages
│   ├── index.js      # Home page
│   ├── projects/     # Projects overview and a page for each project
│   ├── contact.js    # Contact form
│   ├── blog/         # Blog pages
│   └── services/     # Piano lessons page
├── public/           # Static assets
└── styles/           # Global styles
```

## Deployment

Deploy easily with [Vercel](https://vercel.com):

```bash
npm run build
```

## Contact

- Email: decodewithdaniel@gmail.com
- LinkedIn: [dtham14](https://www.linkedin.com/in/dtham14/)
- GitHub: [Dtham14](https://github.com/Dtham14)
- QuizNotes: [quiznotes.ca](https://www.quiznotes.ca/)

## License

MIT
