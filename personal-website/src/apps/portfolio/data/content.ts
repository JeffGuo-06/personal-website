// Import assets
import linkedinmaxxAudio from '../assets/linkedinmaxx.mp3';
import linkedinmaxxCover from '../assets/linkedinmaxx.png';
import nailongifyImage from '../assets/nailongify.png';
import propertyImage from  '../assets/property.png';
// Types
export interface Song {
  title: string;
  artist: string;
  coverImage: string;
  audioSrc: string;
  lyrics: string;
}

export interface Project {
  title: string;
  subtitle?: string;
  tech: string[];
  description: string;
  codeLink?: string;
  demoLink?: string;
  imageType: 'standard' | 'iphone';
  imageSrc: string;
}

export interface EducationItem {
  school: string;
  program: string;
  gpa?: string;
  location: string;
  dateRange: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyLink?: string;
  location?: string;
  dateRange: string;
  bullets: string[];
}

// Music Data
export const songs: Song[] = [
  {
    title: 'linkedinmaxx',
    artist: 'JEFFGUO.md',
    coverImage: linkedinmaxxCover,
    audioSrc: linkedinmaxxAudio,
    lyrics: `
I’m tryna linkedinmaxx (yeah)
All these employers wont know how to act (yeah)
My posts are special they give heart attacks (yeah)
So, put your head down and comment, “Congrats!” (yeah)
Take me to the app (uh-huh)

Scroll the home page, (uh-huh)
I see these big tech people every day (uh-huh)
I start to look at my life in dismay (uh-huh)
sometimes, I wished all these posts were fake (uh-huh)
I know what to do

“Thrilled to share! “ (go ahead just post)
“Five things I learned…” (go ahead just post)
B2B (go ahead just post)
B2C (go ahead just post)
“This week, I had the chance” (go ahead just post)
“I just built the next…” (go ahead just post)
“Comment your email” (go ahead just post)
“We’re hiring!”(go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on

I’m tryna linkedinmaxx (yeah)
All these employers wont know how to act (yeah)
My posts are different they give heart attacks (yeah)
So, put your head down and comment, “Congrats!” (yeah)
Take me to the app (uh-huh)

Scroll the home page, (uh-huh)
I see these big tech people every day (uh-huh)
I start to look at my life in dismay (uh-huh)
sometimes, I wished all these posts were fake (uh-huh)
I know what to do

“Thrilled to share! “ (go ahead just post)
“Five things I learned…” (go ahead just post)
B2B (go ahead just post)
B2C (go ahead just post)
“This week, I had the chance” (go ahead just post)
“I just built the next…” (go ahead just post)
“Comment your email” (go ahead just post)
“We’re hiring!”(go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on

You ready?
You ready?
You ready?
Uh … yeah

I’m tryna linkedinmaxx (yeah)
All these employers wont know how to act (yeah)
My posts are different they give heart attacks (yeah)
So, put your head down and comment, “Congrats!” (yeah)
Take me to the app (uh-huh)

“Thrilled to share! “ (go ahead just post)
“Five things I learned…” (go ahead just post)
B2B (go ahead just post)
B2C (go ahead just post)
“This week, I had the chance” (go ahead just post)
“I just built the next…” (go ahead just post)
“Comment your email” (go ahead just post)
“We’re hiring!”(go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on (go ahead just post)
get ur linkedin on
`,
  },
  // Add more songs here...
];

// Projects Data
export const gamesProjects: Project[] = [
  {
    title: 'Property Higher or Lower?',
    subtitle: 'Real-estate price guessing game — 400+ users',
    tech: ['React', 'Supabase', 'Selenium'],
    description:
      'Real-estate price guessing game with multi-pack leaderboards, percentile rankings, and a checkpointing Selenium listing pipeline. 400+ users.',
    demoLink: 'https://property.guojeff.com',
    imageType: 'standard',
    imageSrc: propertyImage,
  },
  {
    title: 'Nailongify',
    subtitle: 'Real-time facial expression game — 300+ users',
    tech: ['React', 'TensorFlow.js', 'face-api.js', 'Supabase'],
    description:
      'In-browser facial expression matching game with zero server inference, 68-landmark geometry blending, and Supabase leaderboards. 300+ users.',
    demoLink: 'https://nailongify.guojeff.com',
    imageType: 'standard',
    imageSrc: nailongifyImage,
  },
  {
    title: '137Games',
    subtitle: 'Private multiplayer party-game library built for friends',
    tech: ['Node.js', 'Socket.IO', 'React', 'TypeScript'],
    description:
      'Self-hosted multiplayer game hub for friends with shared accounts, live rooms, and real-time game servers.',
    imageType: 'standard',
    imageSrc: '/assets/137games.svg',
  },
];

export const otherProjects: Project[] = [
  {
    title: 'Focus Muffle',
    subtitle: 'System-wide audio muffle menu bar app for macOS & Windows',
    tech: ['Swift', 'Core Audio', 'SwiftUI'],
    description:
      'Menu bar app that muffles all system audio for focusing via a Core Audio process tap, with five acoustic rooms, draggable EQ, and an audio-reactive shader ring.',
    imageType: 'standard',
    imageSrc: '/assets/focus-muffle.png',
  },
  {
    title: 'Friend Time',
    subtitle: 'Multiplayer screen-time iOS app on TestFlight',
    tech: ['SwiftUI', 'FamilyControls', 'Supabase'],
    description:
      'iOS screen-time league app for friends with Apple Screen Time tracking, category breakdowns, and live scrolling-now indicators.',
    imageType: 'iphone',
    imageSrc: '/assets/friend-time.png',
  },
  {
    title: 'The Boards',
    subtitle: 'Shared leaderboard iOS app — 100+ users on the App Store',
    tech: ['React Native', 'Expo', 'Supabase'],
    description:
      'Shipped to the App Store (100+ users) with Supabase Realtime leaderboards and Expo push notifications.',
    codeLink: 'https://github.com/JeffGuo-06/the-boards',
    demoLink: 'https://theboards.app',
    imageType: 'iphone',
    imageSrc: '/assets/boards-demo.png',
  },
  {
    title: 'Insu',
    subtitle: 'Automated insulin delivery iOS app',
    tech: ['Swift', 'CoreBluetooth', 'RileyLink'],
    description:
      'Led 4 engineers building a Type 1 diabetes iOS app connecting glucose monitors and insulin pumps over Bluetooth with live state reconciliation.',
    codeLink: 'https://github.com/liyuxiao2/INSU',
    demoLink: 'https://devpost.com/software/insu',
    imageType: 'standard',
    imageSrc: '/assets/insu-demo.jpg',
  },
  {
    title: 'IMitate',
    subtitle: 'Medical patient simulator — 200+ unique patients',
    tech: ['Next.js', 'Supabase', 'Gemini API'],
    description: 'Free patient simulation and diagnostic assessment platform for medical students.',
    codeLink: 'https://github.com/liyuxiao2/IMitate',
    demoLink: 'https://imitate-medical-sim.vercel.app/',
    imageType: 'standard',
    imageSrc: '/assets/imitate-demo.jpg',
  },
  {
    title: 'SHOUT',
    subtitle: 'AI voice removal for concert videos — TestFlight beta',
    tech: ['Swift', 'AudioShake', 'Vercel'],
    description: 'iOS app that removes your voice from concert videos using AI stem separation.',
    demoLink: 'https://guojeff.com/shout',
    imageType: 'iphone',
    imageSrc: '/assets/shout-demo.png',
  },
];

// Education Data
export const educationItems: EducationItem[] = [
  {
    school: 'University of Waterloo',
    program: 'Bachelor of Mathematics, Computational Mathematics',
    location: 'Waterloo, ON',
    dateRange: 'Sep 2023 - Jan 2028',
  },
];

// Experience Data
export const experienceItems: ExperienceItem[] = [
  {
    role: 'Software Engineering Intern',
    company: 'Superwhisper',
    companyLink: 'https://superwhisper.com',
    location: 'Toronto, ON',
    dateRange: 'Sep 2026 - Dec 2026',
    bullets: [
      'Shipped 21 features and fixes across 8 macOS releases in 10 weeks for 200K+ weekly users (Swift, SwiftUI, AppKit).',
      'Pitched and built Muffle, a Core Audio process tap that lowers and low-pass filters background audio during dictation with automatic device-change rebuilds (Swift, Core Audio).',
      'Pitched and built one-step local import from 6 dictation and meeting apps (Wispr Flow, Aqua Voice, Typeless, Willow Voice, and more), verified on 3,022 real dictations and used in onboarding and enterprise sales.',
      'Built multi-agent sessions (Option+Tab live-status switcher, terminal/tmux jump, reply stack); cut terminal client lookup from 700 ms to 4 ms across 7 terminals.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Inductive Solutions',
    location: 'Boston, MA',
    dateRange: 'Jan 2026 - Apr 2026',
    bullets: [
      'Built Stripe billing (credit pricing, Flyway migrations) across web, iOS, and Android; fixed a webhook TOCTOU race by catching P2002 conflicts and reusing the existing row (Node.js, Prisma).',
      'Reworked push notifications on Expo Push Service with images and in-app banners; hardened Sygnal with request timeouts and bounded 5xx retries (TypeScript).',
      'Owned the iOS release pipeline from staging to TestFlight via EAS and built a cross-platform calendar across mobile and web (React Native, React, Docker).',
    ],
  },
  {
    role: 'Creator, "Claude\'s Plan"',
    company: '@jeffguo.md',
    companyLink: 'https://www.instagram.com/jeffguo.md',
    dateRange: 'Oct 2025 - Present',
    bullets: [
      'Created "Claude\'s Plan" and developer-parody music catalog: 13.7M+ own Instagram views, 867K+ shares, 18.1K+ followers (IG-verified), and 320K+ Spotify streams.',
      'Generated 4M views performing live for Rippling at SF Tech Week; played 7 solo tech shows across SF, San Jose, and Toronto (up to ~1,000 engineers), including Tech Roast Show and a corporate offsite for TRM Labs.',
    ],
  },
  {
    role: 'Digital Marketing & SEO Intern',
    company: 'Opusense (YC X25)',
    location: 'Toronto, ON',
    dateRange: 'May 2025 - Aug 2025',
    bullets: [
      'Tested mobile release builds with engineering and lifted organic click-through rate by 50% via technical SEO/GEO.',
    ],
  },
];

// Portfolio Projects Data
export const portfolioProjects: Project[] = [
  {
    title: 'The Boards',
    tech: ['React Native', 'Expo', 'Supabase'],
    description: 'A shared leaderboard iOS app designed for friend groups (100+ users on the App Store).',
    codeLink: 'https://github.com/JeffGuo-06/the-boards',
    demoLink: 'https://theboards.app',
    imageType: 'iphone',
    imageSrc: '/assets/boards-demo.png',
  },
  {
    title: 'IMitate',
    tech: ['React', 'Vercel', 'Next.js'],
    description: 'A patient simulator for health students to practice otherwise costly internal medicine (IM) diagnoses.',
    codeLink: 'https://github.com/liyuxiao2/IMitate',
    demoLink: 'https://imitate-medical-sim.vercel.app/',
    imageType: 'standard',
    imageSrc: '/assets/imitate-demo.jpg',
  },
  {
    title: 'SHOUT',
    tech: ['Swift', 'AudioShake'],
    description: 'An AI voice removal app that removes your voice from concert videos.',
    demoLink: 'https://guojeff.com/shout',
    imageType: 'iphone',
    imageSrc: '/assets/shout-demo.png',
  },
];

// Skills Data
export const skillsData = [
  { category: 'Languages', items: ['Swift', 'TypeScript', 'Python', 'JavaScript', 'SQL', 'Bash'] },
  {
    category: 'Apple & Mobile',
    items: ['SwiftUI', 'AppKit', 'Core Audio', 'CoreBluetooth', 'React Native', 'Expo', 'TestFlight', 'Xcode'],
  },
  {
    category: 'Web & Backend',
    items: ['React', 'Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Stripe'],
  },
  {
    category: 'Infra & AI Tools',
    items: ['Docker', 'Vercel', 'Git', 'Linux', 'CI/CD', 'tmux', 'Playwright', 'Claude Code', 'Codex', 'OpenAI API'],
  },
];

// Page Content
export const pageContent = {
  intro: {
    name: 'JEFFGUO.md',
    role: 'Math @ Waterloo',
    location: 'Toronto, ON',
    description: `Let's make coding cool again. (it never was)`,
    bio: 'Computational Math @ Waterloo. SWE intern @ Superwhisper. I build macOS & iOS apps and make tech-parody music at @jeffguo.md.',
  },
  about: {
    image: '/assets/jeff-about.jpg',
    ranking: '#1 Techrot Rapper Songwriter',
    name: 'JEFFGUO.md',
    verified: true,
    stats: 'Full Slack Developer',
    bio: `Hey I'm Jeff! You probably know me from Claude's Plan or my techrot reels, I hope you liked them.

These days, I just wanna create whatever I want, build whatever I want and not think about making money or padding my resume.
Thank you all for letting me do that.`,
    isFollowing: false,
  },
  sections: {
    experience: {
      title: 'Experience',
      subtitle: 'Where I\'ve been building.',
    },
    games: {
      title: 'Games',
      subtitle: "This is fun stuff I've built for friends, you're my friend now.",
    },
    content: {
      title: 'Content',
      subtitle: 'Creative stuff.',
    },
    music: {
      title: 'Music',
      subtitle: 'A developer that also makes music?\n Are we deadass.',
    },
    other: {
      title: 'Projects',
      subtitle: 'More stuff I\'ve been working on.',
    },
  },
  cta: {
    title: "Let's work together",
    description: 'Got an idea or an opportunity? I\'d love to hear about it.',
  },
  socials: {
    instagram: 'https://www.instagram.com/jeffguo.md',
    github: 'https://github.com/JeffGuo-06',
    linkedin: 'https://www.linkedin.com/in/jeffguo06/',
    email: 'jeffguo.06@gmail.com',
  },
};

// Portfolio Page Content (for the business/professional portfolio)
export const portfolioContent = {
  intro: {
    name: 'Jeff Guo',
    role: 'Software Engineer',
    location: 'Toronto, ON',
    description:
      'Computational Math student at Waterloo and software engineering intern at Superwhisper building macOS, iOS, and full-stack apps.',
  },
  sections: {
    projects: {
      title: 'Projects',
      subtitle: 'Driven by the desire to build cool things for my friends to use, here are a few highlights.',
    },
  },
  cta: {
    title: "Let's make it happen",
    description: 'Ready to bring your next project to life? Let\'s connect and create something amazing together.',
  },
  socials: {
    github: 'https://github.com/JeffGuo-06',
    linkedin: 'https://www.linkedin.com/in/jeffguo06/',
    email: 'jeffguo.06@gmail.com',
  },
};
