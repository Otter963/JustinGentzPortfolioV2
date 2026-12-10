/* =========================================================================
   JUSTIN GENTZ — PORTFOLIO CONTENT  ★ EDIT THIS FILE TO UPDATE THE SITE ★
   -------------------------------------------------------------------------
   EVERYTHING on the page is rendered from this one file. WHERE ARE IMAGES?
   ▸ Every image on the site is just a file path string next to a comment:
       • SITE.avatar ......... your avatar/mascot image   (assets/img/)
       • PROJECTS[n].thumb ... game screenshots           (assets/img/)
       • ARTWORK[n].src ...... artwork pieces             (assets/art/)
   ▸ Entries titled "PLACEHOLDER — Replace me" are auto-generated samples —
     swap the path for your own file and they're gone.
   ▸ Paths must be RELATIVE (start with "assets/...", never "/...") so they
     work on GitHub Pages project sites.
   To update the site: edit here → drop files into assets/ → push with
   GitHub Desktop. That's it.
   ========================================================================= */

const SITE = {
  name: "Justin Gentz",
  firstName: "Justin",
  lastName: "Gentz",
  role: "Game Designer",
  avatar: "assets/img/OtterFursonaDrawingPFP.jpg", // ★ YOUR PICTURE — drop a file in assets/img/ and point to it here
  tagline:
    "I am a game designer specializing in Unity C# programming and 3D environment art and texturing, and I am completing my Bachelor's Degree in Game Design and Production at SAE Institute in Johannesburg, South Africa.",
  bio: "Over three years at SAE I have shipped three games to itch.io — from my first Unity script to my first full 3D project — alongside a growing 2D art portfolio of fanart and illustration. I love the moment a rough grey-box level becomes a place someone wants to stay in.",
  email: "otterart963@gmail.com",
  phone: "079 893 6412",
  cvLink: "CVFile/WIL%20Practice%20CV.pdf", // relative path — works on GitHub Pages and in preview
  // Stats shown in the hero (label + value — edit freely)
  stats: [
    { value: "3", label: "Years at SAE Institute" },
    { value: "3", label: "Games shipped on itch.io" },
    { value: "3", label: "Featured artworks" },
    { value: "∞", label: "Pixels placed" },
  ],
  // Big scrolling marquee — your specialities
  marquee: ["Unity C# Programming", "3D Environment Art", "3D Texturing", "Game Design", "UI/UX", "2D Artwork"],
  // Character sheet (right card in About)
  character: {
    level: "LVL 3 YRS",
    guild: "SAE Institute Johannesburg, Rosebank",
    spec: "Unity C# · 3D Environment Art",
    base: "Johannesburg, South Africa",
  },
  // XP skill bars — percentage is the fill amount (0–100)
  skills: [
    { name: "Unity C# Programming", pct: 80, rank: "MAIN SPEC" },
    { name: "3D Environment Art", pct: 75, rank: "MAIN SPEC" },
    { name: "3D Texturing", pct: 70, rank: "SPECIALIST" },
    { name: "UI / UX Design", pct: 65, rank: "SPECIALIST" },
    { name: "2D Artwork & Illustration", pct: 72, rank: "SIDE QUEST" },
  ],
  // Where to point the "itch.io" link under the Game Vault heading
  itchProfileUrl: "https://otter963.itch.io/",
};

/* ---- GAMES --------------------------------------------------------------
   thumb  : image path — put your own screenshots in assets/img/ and update
   link   : your itch.io game page URL
   tags   : shown as small chips on the card                            ---- */
const PROJECTS = [
  {
    id: "tokyo-crimes-division",
    title: "Tokyo Crimes Division",
    tagline: "Superhot × Hotline Miami — eliminate the Yakuza",
    description: "My latest release, made with Zer0-Mag Studios in a team of four. A PSX-style top-down shooter about eliminating Yakuza across neon-lit Tokyo.",
    tags: ["3D", "PSX", "Top-down Shooter", "Team Project"],
    thumb: "assets/img/game_tcd_1.png", // ★ REAL screenshot from the itch page — swap for your own anytime
    link: "https://zer0-mag-studios.itch.io/tokyo-crimes-division",
    latest: true, // shows the amber ★ LATEST badge instead of a game number
  },
  {
    id: "pacmoon",
    title: "Pacmoon",
    tagline: "Pac-Man... but he has a gun",
    description: "My very first game made in Unity while practicing scripting. A maze arcade game with one very big upgrade to the classic formula.",
    tags: ["Unity", "C#", "Arcade"],
    thumb: "assets/img/game_puzzle.jpg", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/pacmoon",
  },
  {
    id: "hidden-catch",
    title: "Hidden Catch",
    tagline: "Collect books to uncover the story",
    description: "My first attempt at making a proper 2D game — a collection-driven narrative where the books you find piece the story together.",
    tags: ["2D", "Narrative", "Collection"],
    thumb: "assets/img/game_rpg.jpg", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/hidden-catch",
  },
  {
    id: "dilemmas",
    title: "Dilemmas",
    tagline: "Choices inspired by The Stanley Parable",
    description: "My first 3D game. A short narrative experience about solving dilemmas, with a narrator who definitely has opinions about your choices.",
    tags: ["3D", "Narrative", "Unity"],
    thumb: "assets/img/game_platformer.jpg", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/dilemmas",
  },
];

/* ---- ART GALLERY --------------------------------------------------------
   tall : true = the piece spans two rows in the grid (for portrait art)
   Make the FIRST gallery piece tall-ish for a nice mixed grid.
   Add your pieces: drop the file in assets/art/ and add an entry.       ---- */
const ARTWORK = [
  {
    title: "Fade — Valorant Fanart",
    medium: "Digital Painting · Year 1",
    desc: "Fan art of Fade from Valorant, painted during my first year of my bachelor's degree.",
    src: "assets/art/art_fade_valorant.jpg",
    tall: false,
  },
  {
    title: "Tokyo Ghoul — Watercolour",
    medium: "Watercolour & Digital · Year 1",
    desc: "A Tokyo Ghoul fan art piece finished with watercolour texturing, from my first year.",
    src: "assets/art/art_tokyo_ghoul.jpg",
    tall: true,
  },
  {
    title: "Piccadilly — Persona 5 Style",
    medium: "Digital Illustration",
    desc: "I wanted to make something Persona 5 related, and London's Piccadilly Circus came to mind. More on my ArtStation.",
    src: "assets/art/art_piccadilly_persona.jpg",
    tall: false,
    link: "https://www.artstation.com/otterart963",
  },
  // ▼▼ PLACEHOLDERS — replace these three with your own artwork files ▼▼
  {
    title: "Dusk Valley",
    medium: "PLACEHOLDER — Replace me",
    desc: "This is a sample image. Swap it for your own piece: drop a file into assets/art/ and update the path here.",
    src: "assets/img/art_landscape.jpg",
    tall: true,
  },
  {
    title: "Night Lighthouse",
    medium: "PLACEHOLDER — Replace me",
    desc: "Sample image — replace with your own artwork.",
    src: "assets/img/art_seascape.jpg",
    tall: false,
  },
  {
    title: "Cozy Dev Room",
    medium: "PLACEHOLDER — Replace me",
    desc: "Sample image — replace with your own artwork.",
    src: "assets/img/art_isometric.jpg",
    tall: false,
  },
];

/* ---- QUEST LOG (timeline) ----------------------------------------------
   done: true = filled node (past), false = in progress                 ---- */
const TIMELINE = [
  {
    year: "2021",
    title: "Press Start — Benoni High School",
    desc: "Started at Benoni High School, finished matric in 2023, and spent every free hour drawing and modding games instead of sleeping.",
    badge: "QUEST COMPLETE",
    done: true,
  },
  {
    year: "2024",
    title: "New Game+ — SAE Institute, Johannesburg",
    desc: "Enrolled in the Bachelor of Arts in Game Design and Production at SAE Institute Johannesburg (Rosebank). First Unity scripts followed quickly.",
    badge: "NEW QUESTLINE",
    done: true,
  },
  {
    year: "ALONG THE WAY",
    title: "Side Quests — Three Games Shipped",
    desc: "Shipped Pacmoon, Hidden Catch and Dilemmas to itch.io, and built up a 2D art portfolio of fanart and illustration along the way.",
    badge: "3 / 3 GAMES RELEASED",
    done: true,
  },
  {
    year: "2026",
    title: "Final Boss — Graduation",
    desc: "Completing my Bachelor's Degree in Game Design and Production and looking for junior roles, internships and collaborations in the games industry.",
    badge: "IN PROGRESS...",
    done: false,
  },
];

/* ---- ACHIEVEMENTS (badge strip under the timeline) ---- */
const ACHIEVEMENTS = [
  { code: "ACH-01", name: "First Unity Game", sub: "Pacmoon — shipped to itch.io" },
  { code: "ACH-02", name: "First 2D Game", sub: "Hidden Catch — narrative collection" },
  { code: "ACH-03", name: "First 3D Game", sub: "Dilemmas — Stanley Parable inspired" },
  { code: "ACH-04", name: "BA Game Design & Production", sub: "SAE Institute — Class of 2026" },
  { code: "ACH-05", name: "2D Art Portfolio", sub: "Fanart & illustration collection" },
];

/* ---- CONTACT LINKS (bottom grid) ---- */
const SOCIALS = [
  { name: "Itch.io", handle: "otter963.itch.io", url: "https://otter963.itch.io/" },
  { name: "GitHub", handle: "github.com/otter963", url: "https://github.com/otter963" },
  { name: "ArtStation", handle: "artstation.com/otterart963", url: "https://www.artstation.com/otterart963" },
  { name: "Twitter / X", handle: "@Otter963", url: "https://twitter.com/Otter963" },
];

/* ---- DEVLOG / PATCH NOTES ----------------------------------------------
   One entry = one patch-notes card (newest first). Lines that start with
   "+ " render green (new), "~ " render amber (change), "- " pink (removed).
   version : the little chip on the left — call it whatever you like
   date    : shown top right
   link    : optional — adds a "VIEW RELEASE" button                     ---- */
const DEVLOG = [
  {
    version: "v1.1",
    date: "NOV 2026",
    title: "Tokyo Crimes Division ships!",
    notes: [
      "+ Released with Zer0-Mag Studios — team of 4 (Otter963, Disco Lizzard, Jaiden, Keegan)",
      "+ PSX-style top-down shooter inspired by Superhot and Hotline Miami",
      "+ Playable now on itch.io",
    ],
    link: "https://zer0-mag-studios.itch.io/tokyo-crimes-division",
  },
  {
    version: "v1.0",
    date: "2026",
    title: "Portfolio 2.0 — arcade rebuild",
    notes: [
      "+ New dark-arcade portfolio with game vault, art gallery and quest log",
      "~ Everything on the site is now editable from this one file",
    ],
    link: "",
  },
];
