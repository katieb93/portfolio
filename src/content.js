// Everything the page says lives here.

// ---------- Services ----------
export const SERVICES = [
  {
    title: "Website design & build",
    text: "A custom website that looks like you and works on every screen. I handle the design, the writing and the building, so you don’t have to juggle three different people.",
  },
  {
    title: "Website copy & content",
    text: "Clear, warm words for your homepage, about page, product pages and FAQs. Years of UX writing taught me to write for the people actually reading.",
  },
  {
    title: "Email, social & video",
    text: "Newsletters, launch emails, social posts and short video edits that sound like you, with experience in Mailchimp, HubSpot and Adobe’s creative tools.",
  },
  {
    title: "Help centers & guides",
    text: "Friendly how-to articles and FAQs so your customers can find answers on their own, and you get fewer repeat questions in your inbox.",
  },
];

export const PROCESS = [
  {
    title: "Let’s chat",
    text: "Tell me about your business and what you need. No tech knowledge required. That’s my job.",
  },
  {
    title: "Plan & draft",
    text: "I put together a plan and first drafts of the design and words for you to react to.",
  },
  {
    title: "Polish & launch",
    text: "We refine it together until it feels right, then it goes live.",
  },
];

// ---------- Featured client work ----------
// Add a url to any example to show it as a link; examples with url "" stay hidden.
export const CLIENT_WORK = {
  client: "The Paramount & State Theatres",
  place: "Austin, TX",
  role: "Web Content Assistant, Marketing",
  dates: "Sep 2025 – Nov 2026",
  intro:
    "Austin’s historic Paramount and State Theatres host hundreds of shows, films and community events every year. On their marketing team, I designed, wrote and built web pages that had to look on-brand, read clearly and stay accurate down to the last showtime.",
  highlights: [
    "Designed and built new pages in WordPress within the theatres’ established brand, including the 2025 Impact Report.",
    "Created ticketing and event pages from HTML templates, plus Bandsintown listings, for a packed calendar of shows.",
    "Set up UTM tracking so the marketing team could see which campaigns actually sold tickets.",
    "Started and led weekly web-update meetings to keep the site current and the team in sync.",
  ],
  tags: ["WordPress", "Brand guidelines", "Event & ticketing pages", "HTML templates", "Bandsintown", "UTM tracking"],
  examples: [
    { label: "2025 Impact Report", url: "https://www.austintheatre.org/impact-report-2025/" },
    { label: "Event page example", url: "" },
    { label: "Visit the theatres’ website", url: "https://www.austintheatre.org/" },
  ],
};

// ---------- Projects ----------
// repoUrl / liveUrl: leave "" to hide the button.
// The modal shows: overview (plain English first), features, technical
// ("Behind the scenes", the full write-up) and origin ("The backstory").
export const PROJECTS = [
  {
    id: "reel-draft",
    title: "The Reel Draft",
    status: "Live",
    tagline:
      "Fantasy football, but for movies. Friends take turns ‘drafting’ the best films of any year and compete for the top score.",
    stack: ["React", "Supabase", "TMDb API", "Axios", "Jest"],
    repoUrl: "",
    liveUrl: "https://thereeldraft.com/",
    origin: [
      "My passion for film and television was the inspiration for my first project.",
      "A take on sports fantasy drafts, The Reel Draft allows users to ‘draft’ movies of any given year and create the best collection of movies in competition with their friends.",
    ],
    overview: [
      "The Reel Draft is a web app where players take turns picking movies from a given year, then see whose collection scores best. Movie information comes straight from The Movie Database, so every film is a search away.",
      "It offers user authentication, data gathering and movie data retrieval via The Movie Database (TMDb) API, with multiple game modes that let users select and rank movies based on different criteria.",
    ],
    features: [
      "Quick Draft: jump in and play, no login required",
      "Legacy Draft: log in to save your leagues and history",
      "Manage player names and organize the draft order",
      "Scoring and history based on each player’s movie selections",
      "Search any movie and see its details via TMDb",
    ],
    technical: [
      "The project relies on React, Supabase for authentication and backend operations, Axios for API requests, and Jest for testing.",
      "It also includes styling through various CSS files and legacy components that demonstrate alternative approaches to the same functionality.",
      "Environment variables (REACT_APP_TMDB_API_KEY, SUPABASE_URL and SUPABASE_ANON_KEY) need to be set for proper configuration. The project is licensed under the MIT License.",
    ],
  },
  {
    id: "clip-hits",
    title: "Clip Hits",
    status: "In development",
    tagline:
      "Type a word, get a playlist. Clip Hits finds the songs people pair most with any mood or idea.",
    stack: ["React", "Spotify Web API", "OAuth", "Axios", "Spotify Web API JS"],
    repoUrl: "",
    liveUrl: "",
    origin: [
      "Editing and music curation changed my perception of story and score. To improve my writing, I began creating playlists for my characters and my plots, which led me to wonder why playlist curation based on a keyword didn’t exist.",
      "I’ve since turned that idea into a web app. Clip Hits is a passion project with real user-behavior data potential.",
    ],
    overview: [
      "Clip Hits takes a user’s search input, finds the 100 most popular Spotify playlists containing that keyword, and creates a 30-track playlist with the most common songs across all 100.",
      "It’s a web application designed to help users create custom Spotify playlists by integrating with the Spotify API: search for playlists, fetch their tracks, and generate a new playlist of the most frequently featured songs.",
    ],
    features: [
      "Secure Spotify account sign-in via OAuth",
      "Search playlists by any word, mood or theme",
      "Fetches tracks and ranks the songs that appear most across 100 playlists",
      "Generates and saves a new 30-track playlist to your Spotify",
      "Responsive design for phone and desktop",
    ],
    technical: [
      "Built with React, using Axios and Spotify Web API JS, and currently in development using Spotify’s robust API.",
      "Installation involves cloning the repository, installing dependencies, and configuring Spotify API credentials in a .env file. The app is open source and licensed under the MIT License.",
    ],
  },
  {
    id: "novel-list",
    title: "The Novel List",
    status: "In development",
    tagline:
      "A home online where authors share their manuscripts and literary agents and editors find their next great project.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Supabase", "Google Books API", "TMDb API"],
    repoUrl: "",
    liveUrl: "",
    origin: [
      "The more I learned about UI/UX, and the more technical my writing became, the more I wanted to understand the back end of the companies I was providing the voice for. So in 2023 I took the biggest pivot I’ve ever taken and enrolled at Springboard.",
      "In doing so, I realized I could combine my career in writing and film with building for the web. That realization led to The Novel List.",
    ],
    overview: [
      "The Novel List is a comprehensive web platform that connects authors seeking feedback and visibility for their manuscripts with agents and editors looking for promising projects to develop.",
      "It offers a user-friendly interface for project submissions, manuscript management and professional evaluations. Authors can upload manuscript excerpts, query letters and synopses and manage their public profiles. Agents and editors get advanced search and filtering, customizable preferences and tools for managing communication with authors.",
    ],
    features: [
      "Secure authentication with separate author and agent/editor accounts",
      "Upload and manage manuscript excerpts, query letters and synopses",
      "Public author profiles",
      "Advanced search, filtering and customizable preferences for agents and editors",
      "Tools for managing communication with authors",
      "A comprehensive analytics dashboard and personalized dashboards",
      "Google Books and TMDb integrations for richer listings and media comparisons",
      "Responsive design",
    ],
    technical: [
      "Built with React.js on the frontend, Node.js with Express.js on the backend, and PostgreSQL managed via Supabase. It focuses equally on frontend and backend functionality, using multiple APIs and a robust database to manage user data and other sources.",
      "Planned: machine-learning algorithms for project recommendations. Stretch goals include collaborative tools, real-time feedback and extensive search capabilities for literary agents, making The Novel List a comprehensive solution for the publishing industry.",
    ],
  },
];

// ---------- Story ----------
// Each scene is written like a screenplay slug line.
// "project" scenes pull in a project card by id.
export const JOURNEY = [
  {
    slug: "EXT. AUSTIN, TX — 2016",
    title: "Hook ’em",
    body: [
      "In 2016, I graduated from the University of Texas at Austin. There, just down the street from where I grew up, I earned my B.S. in Radio-Television-Film and a certificate in creative writing.",
      "I wrote several novels and screenplays and won an award with Austin’s chapter of SCBWI. My passion for film and television was the inspiration for my first project.",
    ],
    project: "reel-draft",
    projectIntro:
      "A take on sports fantasy drafts: draft the movies of any given year and build the best collection in competition with your friends.",
  },
  {
    slug: "EXT. LOS ANGELES, CA — LATER",
    title: "Lights, camera, MFA",
    body: [
      "Over the next few years, I moved to Los Angeles, where I earned my MFA in Writing and Producing for Television from Loyola Marymount University. At LMU I trained in film and television development at the following companies.",
      "I developed my thesis, produced a short film, and wrote and wrote and wrote. I also learned how to edit and taught myself Adobe’s suite of tools. All, really, in the service of creating film tributes.",
    ],
    chips: ["Skybound Entertainment", "Amazon Studios", "Universal Content Productions"],
    project: "clip-hits",
    projectIntro:
      "This experience of editing and music curation changed my perception of story and score, and I began creating playlists for my characters and plots.",
  },
  {
    slug: "INT. HOME OFFICE, AUSTIN — 2020",
    title: "The voice of the brand",
    body: [
      "In 2020, I moved back home and began working in UX and copywriting at Artkive, The Helper Bees and Backpack. I wrote knowledge bases from the ground up, social media campaigns, and UI/UX copy across complete website overhauls.",
    ],
    chips: ["Artkive", "The Helper Bees", "Backpack"],
  },
  {
    slug: "INT. SPRINGBOARD — 2023",
    title: "The biggest pivot",
    body: [
      "The more I learned about UI/UX and the more technical my writing became, the more I wanted to understand the ‘back end’ of the companies I was providing the voice for… and so, in 2023, I took the biggest pivot I’ve ever taken and enrolled at Springboard!",
      "In doing so, I realized I could combine my career in writing and film with building for the web.",
    ],
    project: "novel-list",
    projectIntro:
      "That realization led to The Novel List: a platform connecting authors with the agents and editors looking for their next project.",
  },
  {
    slug: "INT. THE PARAMOUNT THEATRE — 2025",
    title: "Behind the marquee",
    body: [
      "I joined the marketing team at Austin’s historic Paramount and State Theatres, building web pages, event listings and the 2025 Impact Report for one of the city’s most beloved landmarks.",
    ],
    chips: ["Paramount Theatre", "State Theatre"],
  },
  {
    slug: "INT. NOW — CONTINUOUS",
    title: "Fade in",
    body: [
      "Today, I write Python, JavaScript, React and much more, and I bring design, writing and building together to help people and businesses show up online with websites and content that feel like them.",
      "For the same reasons I fell in love with cinema, I’ve fallen in love with building for the web: it gives me a chance to innovate, tell a story, and share my mind with the world.",
    ],
  },
];

// ---------- Experience ----------
// Plain-language skills for clients...
export const SKILLS = [
  "Website design", "Website building", "WordPress", "Copywriting", "UX writing",
  "Content strategy", "Email marketing", "Social media", "SEO",
  "Help centers & knowledge bases", "API documentation", "User research & usability testing",
  "Video editing", "Adobe Creative Suite", "Social graphics", "Paid social ads",
  "Google Analytics", "HubSpot", "Mailchimp", "Hootsuite", "JIRA & Agile",
];

// ...and the full technical list from my resume.
export const TECH_SKILLS = [
  "JavaScript", "ES6", "HTML", "CSS", "Python", "C++", "SQL",
  "Node.js", "Express", "ReactJS", "Redux", "Flask",
  "APIs", "OSI model", "POX Controller", "GitHub",
];

export const EXPERIENCE = [
  {
    company: "Austin Theatre Alliance",
    role: "Web Content Assistant, Paramount & State Theatres",
    dates: "Sep 2025 – Nov 2026",
    place: "Austin, TX",
    bullets: [
      "Designed and built new WordPress pages within the theatres’ brand, including the 2025 Impact Report.",
      "Created event and ticketing pages from HTML templates, plus Bandsintown listings.",
      "Set up UTM tracking to measure which campaigns drove ticket sales.",
      "Started and led weekly web-update meetings with the marketing team.",
    ],
  },
  {
    company: "Backpack Group",
    role: "UX Content Developer",
    dates: "Feb 2022 – Mar 2024",
    place: "Austin, TX",
    bullets: [
      "Built and administered a proprietary knowledge base on a custom content management system (CMS) from inception, ensuring data integrity, scalability and business continuity.",
      "Spearheaded company-wide writing guidelines, keeping style, voice and tone consistent across all content.",
      "Conducted user research and usability testing, using internal stakeholder interviews and external user feedback to improve the product experience.",
      "Collaborated within an Agile product development framework, using JIRA for project management and ticketing.",
      "Crafted content tailored to users’ emotional states while aligning with business goals, spanning pitches, internal marketing collateral and video production.",
      "Coordinated across multiple teams, leading self-directed projects from idea to execution.",
      "Led the creation and refinement of API documentation, ensuring clarity, accuracy and consistency in technical communication across the organization.",
    ],
  },
  {
    company: "The Helper Bees",
    role: "Lifecycle Content Specialist",
    dates: "Jan 2021 – Jan 2022",
    place: "Austin, TX",
    bullets: [
      "Achieved a 3x increase in brand awareness and engagement by using data from Google Analytics and HubSpot to optimize performance.",
      "Developed and implemented HTML/CSS code for all web-based content.",
      "Managed automated email campaigns and drip sequences in Mailchimp to nurture user engagement.",
      "Led organic and paid social media across multiple channels with comprehensive campaign strategies.",
      "Performed in-depth market research to identify emerging trends, consumer behaviors and opportunities.",
    ],
  },
  {
    company: "Artkive",
    role: "Marketing Project Manager",
    dates: "Apr 2020 – Dec 2020",
    place: "Los Angeles, CA",
    bullets: [
      "Managed marketing team projects using Agile methodologies and best practices.",
      "Wrote copy for eCommerce platforms and print marketing collateral.",
      "Designed, wrote and executed email marketing campaigns and landing page content.",
      "Collaborated with product and development teams to align UX design and SEO strategy.",
    ],
  },
];

export const EDUCATION = [
  { school: "Springboard", degree: "Software Engineering Training", year: "2025" },
  { school: "Loyola Marymount University", degree: "MFA, Writing and Producing for Television", year: "2020" },
  { school: "The University of Texas at Austin", degree: "B.S. Radio-Television-Film, Creative Writing certificate", year: "2016" },
];
