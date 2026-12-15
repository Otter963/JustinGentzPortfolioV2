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
    "I am a game designer specializing in Unity C# programming and 3D environment art and texturing, and I have completed my Bachelor's Degree in Game Design and Production at SAE Institute(currently pending) in Johannesburg, South Africa.",
  bio: "In my three years at SAE I have shipped three games onto itch.io; my first being my first exposure to programming to my first full 3D project; I have a growing 2D art portfolio of fanart and illustration. Making fictional worlds feel alive is something I take joy in.",
  email: "otterart963@gmail.com",
  phone: "079 893 6412",
  cvLink: "CVFile/WIL%20Practice%20CV.pdf", // relative path — works on GitHub Pages and in preview
  // Stats shown in the hero (label + value — edit freely)
  stats: [
    { value: "3", label: "Years at SAE Institute" },
    { value: "3", label: "Games shipped on itch.io" },
    { value: "6", label: "Featured artworks" },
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
    id: "dilemmas",
    title: "Dilemmas",
    tagline: "Choices inspired by The Stanley Parable",
    description: "My first 3D game. A short narrative experience about solving dilemmas, with a narrator who definitely has opinions about your choices.",
    tags: ["3D", "Narrative", "Unity"],
    thumb: "assets/img/DilemmasMainImage.png", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/dilemmas",
  },
  {
    id: "hidden-catch",
    title: "Hidden Catch",
    tagline: "Collect books to uncover the story",
    description: "My first attempt at making a proper 2D game — a collection-driven narrative where the books you find piece the story together.",
    tags: ["2D", "Narrative", "Collection"],
    thumb: "assets/img/HiddenCatchMainImage.png", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/hidden-catch",
  },
  {
    id: "pacmoon",
    title: "Pacmoon",
    tagline: "Pac-Man... but he has a gun",
    description: "My very first game made in Unity while practicing scripting. A maze arcade game with one very big upgrade to the classic formula.",
    tags: ["Unity", "C#", "Arcade"],
    thumb: "assets/img/PacmoonMainImage.png", // sample image — replace with your own screenshot
    link: "https://otter963.itch.io/pacmoon",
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
    desc: "I did some fanart of Fade from Valorant experimenting with blending.",
    src: "assets/art/art_fade_valorant.jpg",
    tall: false,
  },
  {
    title: "Tokyo Ghoul — Watercolour",
    medium: "Watercolour & Digital · Year 1",
    desc: "I really wanted to experiment with watercolouring, and Sui Ishida had a style I really wanted to try and study with his series Tokyo Ghoul.",
    src: "assets/art/art_tokyo_ghoul.jpg",
    tall: true,
  },
  {
    title: "Piccadilly — Persona 5 Style",
    medium: "Digital Illustration",
    desc: "I wanted to do something with Persona 5 and since I had been to the UK recently at the time, thought why not make it Persona 5 style.",
    src: "assets/art/art_piccadilly_persona.jpg",
    tall: false,
    link: "https://www.artstation.com/otterart963",
  },
  // ▼▼ PLACEHOLDERS — replace these three with your own artwork files ▼▼
  {
    title: "Persona 3 Reload - Fanart",
    medium: "Digital Illustration",
    desc: "I was really into playing Persona 3 Reload at the time and wanted to make fanart of it.",
    src: "assets/art/Persona3ReloadMCIllustration01.png",
    tall: true,
    link : 
  },
  {
    title: "Mark from Invincible",
    medium: "Digital Illustration",
    desc: "Since Invincible was airing at the time, I wanted to make fanart of him.",
    src: "assets/art/MarkInvinciblePunch.png",
    tall: false,
    link : 
  },
  {
    title: "Reader(OC) Wallpaper",
    medium: "Digital Illustration",
    desc: "I had an OC, Reader, from one of my games and wanted to make a wallpaper of her.",
    src: "assets/art/Reader(OC)MikuWallpaper.jpg",
    tall: false,
    link : 
  },
];

/* ---- QUEST LOG (timeline) ----------------------------------------------
   done: true = filled node (past), false = in progress                 ---- */
const TIMELINE = [
  {
    year: "2021",
    title: "Press Start — Benoni High School",
    desc: "Started at Benoni High School, finished matric in 2023, and spent every free hour trying to figure out my life playing games and ended up in game design",
    badge: "QUEST COMPLETE",
    done: true,
  },
  {
    year: "2024",
    title: "New Game+ — SAE Institute, Johannesburg",
    desc: "Enrolled in Bachelor of Arts in Game Design and Production at SAE Institute Johannesburg (Rosebank). First Unity programs followed quickly.",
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
    desc: "Finished my Bachelor's Degree and studies and am currently awaiting the actual degree itself while job searching with my portfolio.",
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
