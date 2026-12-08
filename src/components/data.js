export const projects = [
  {
    id: 0,
    title: "mangaMaker",
    subtitle: "TypeScript, Node, Image Generation APIs",
    description:
      "Turns a short brief into a finished manga of 1 to 25 pages that you can read in the browser or export as PDF/CBZ. An eight-stage deterministic pipeline keeps characters looking like themselves across up to 125 panels, checks every image before it's used, and enforces a cost ceiling before each paid API call. It has no runtime dependencies, and its 793 tests run against mock providers only.",
    image: "./mangamaker.jpg",
    link: "https://github.com/JeffMuter/mangaMaker",
  },
  {
    id: 1,
    title: "muse",
    subtitle: "Golang, gRPC, Docker, AWS, Claude API",
    description:
      "An audio pipeline of Go microservices for meeting transcription and topic alerts. RTSP feeds are ingested with ffmpeg and transcribed, then summarized and tagged by an LLM, and anything matching a watched topic triggers an email. A single gRPC service owns the SQLite database, so no other service can send it a malformed query. A one-terminal demo runs the whole loop with only an API key.",
    image: "./muse.svg",
    link: "https://github.com/JeffMuter/muse",
  },
  {
    id: 2,
    title: "Prism",
    subtitle: "Golang, SQLite, OpenStreetMap",
    description:
      "A geolocated city-builder that runs entirely in the terminal, with ASCII graphics that scale to any screen. Your real GPS or WiFi location anchors a home base, terrain data from OpenStreetMap decides what you can build nearby, and workers called prismkin gather resources and bring back lore hidden around real-world landmarks.",
    image: "./ar-game.jpeg",
    link: "https://github.com/JeffMuter/prism",
  },
  {
    id: 3,
    title: "Saorsa Blog",
    subtitle: "Hugo, Golang JavaScript, HTML, CSS",
    description:
      "A developer blog that I personally run. I write the articles, make the posts. Normally focusing on my journey as a programmer, from what I have been doing with my local developer community, project highlights, and deep dives into programming topics.",
    image: "./saorsadev.png",
    link: "https://saorsadev.com",
  },
];

export const skills = [
  // TODO add icon of tech skill to skills
  {
    id: 0,
    logo: '/resources/golang-logo.webp',
    title: "Golang",
    description: "Used Professionally for 1+ year in 10+ projects, both personal and enterprise",
  },
  {
    id: 0,
    logo: '/resources/aws-logo.webp',
    title: "Amazon Web Services",
    description: "Using AWS to host my web apps, databases, and other server needs",
  },
  {
    id: 2,
    logo: '/resources/java-logo.png',
    title: "Java",
    description: "Used in 3+ major projects",
  },
  {
    id: 1,
    logo: '/resources/react-logo.png',
    title: "React",
    description: "Used for 1+ year in 10+ small projects",
  },
  {
    id: 3,
    logo: '/resources/javascript-logo.png',
    title: "JavaScript",
    description:
      "Used for 5+ years in 20+ small projects and 4+ large projects",
  },
  {
    id: 4,
    logo: '/resources/spring-logo.png',
    title: "Spring Boot",
    description: "Used in 2+ major projects",
  },
  {
    id: 5,
    logo: '/resources/postgres-logo.png',
    title: "PostgreSQL",
    description: "Used in 2+ major projects",
  },
  {
    id: 6,
    logo: "/resources/html-logo.png",
    title: "HTML",
    description:
      "Used for 5+ years in 20+ small projects and 4+ large projects",
  },
  {
    id: 7,
    logo: '/resources/css-logo.png',
    title: "CSS",
    description:
      "Used for 5+ years in 20+ small projects and 4+ large projects",
  },
  {
    id: 8,
    logo: '/resources/tailwind-logo.png',
    title: "TailwindCSS",
    description: "Used for 1+ year and in 3+ small projects",
  },
];

export const testimonials = [
  "Jeff helped us solve our website problems, that was nice.",  "Really appreciated Mr. Muter's support in fixing some glitches on our company website. He also made detailed notes to help other developers understand his work.",
  "Our IT worker was struggling to add a new technology to our website for our customers. Jeff had no experience with the technology but he learned about the technology and implemented it for us. Now our new shop is up and running on our website. We really appreciated his help.",
];
