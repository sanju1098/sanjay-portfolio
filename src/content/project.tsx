import { Github, Zap } from "lucide-react";

type Project = {
  name: string;
  featuredRank?: number;
  subtitle: string;
  description: string;
  live?: string;
  liveLabel?: string;
  repo?: string;
  images: { src: string; alt: string }[];
  category?: string[];
  stack: string[];
};

export const workProfiles = [
  {
    profileName: "GitHub",
    className: "bg-gray-900 text-white hover:bg-gray-500",
    icon: <Github size={18} />,
    link: "https://github.com/sanju1098",
  },
  {
    profileName: "StackBlitz",
    className: "bg-[#1574ef] text-white hover:bg-[#1574efad]",
    icon: <Zap size={18} />,
    link: "https://stackblitz.com/@sanju1098",
  },
];

export const projects: Project[] = [
  {
    name: "AstraMind – AI-Powered RAG Platform",
    featuredRank: 1,
    subtitle: "PDF question answering with RAG",
    live: "https://astramind-rag.vercel.app",
    repo: "https://github.com/sanju1098/astramind-rag",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1796465305/807f378f-1d17-4257-8c34-2ff4cfa4edcd.png",
        alt: "AstraMind - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1796465311/55fa8ccd-5836-4566-9d14-96c7e3b30d56.png",
        alt: "AstraMind - Chat Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1796465565/7919d401-e44a-42d7-b2d5-36d845538ce9.png",
        alt: "AstraMind - Upload Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1796465587/24fdd4de-7690-4429-9f17-698c021f9c67.png",
        alt: "AstraMind - About Page",
      },
    ],
    description:
      "Full-stack RAG app for asking questions about your own PDFs. Uploads are processed in the background with Vercel Workflow: text is extracted, chunked, embedded with Gemini, and stored in Neon PostgreSQL with pgvector. Answers are grounded in the closest passages found by cosine-similarity search and streamed from Groq. Includes email/password auth, per-user document isolation, upload limits, rate limiting, retries with job recovery, and scheduled cleanup with Vercel Cron.",
    category: [
      "Full-Stack",
      "Generative AI",
      "AI/RAG",
      "Vector Search",
      "Serverless",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN UI",
      "Vercel AI SDK",
      "Google Gemini",
      "Groq",
      "Neon PostgreSQL",
      "pgvector",
      "Drizzle ORM",
      "LangChain Text Splitters",
      "Better Auth",
      "Zod",
      "Vercel Workflow",
      "Vercel Cron",
    ],
  },
  {
    name: "Store MFE – Micro Frontend App",
    featuredRank: 2,
    subtitle: "Webpack Module Federation",
    live: "https://store-web-mfe.vercel.app/",
    repo: "https://github.com/sanju1098/micro-frontend-application",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1795858604/68687f8e-af26-4af4-b2b4-b7d783ab90d0.png",
        alt: "Store MFE - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1795858647/9812a44e-2458-4b7c-b0c5-cda3526ffacc.png",
        alt: "Store MFE - Products Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1795858675/d8845df7-1316-4f3c-8950-0d9f455f2ddf.png",
        alt: "Store MFE - Cart Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1795858657/e46910a1-3583-4c85-b4cb-9802dcd015aa.png",
        alt: "Store MFE - Orders Page",
      },
    ],
    description:
      "Online store built as a micro frontend app. A React shell loads four independently deployed remotes (product, cart, orders, user) at runtime with Webpack 5 Module Federation. Remotes communicate through a backward-compatible contract of typed browser events and storage helpers, with shared components, types and a Tailwind v4 theme in one npm workspace package. A remote that fails to load shows a fallback with a Reload button instead of breaking the app. Products come from DummyJSON, and cart, orders and profile data live in localStorage. Each app has its own Vercel deployment, and multi-stage Docker builds are served by nginx.",
    category: [
      "Micro Frontend",
      "Webpack",
      "Module Federation",
      "React",
      "TypeScript",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Webpack 5",
      "Module Federation",
      "React Router 7",
      "Tailwind CSS 4",
      "npm Workspaces",
      "Docker",
      "Nginx",
      "Vercel",
    ],
  },
  {
    name: "PromptStack",
    featuredRank: 3,
    subtitle: "AI prompt management platform",
    live: "https://prompt-stack-ai.vercel.app",
    repo: "https://github.com/sanju1098/prompt-stack",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356136/4748e27c-79fc-4445-8e3e-a74ffb746137.png",
        alt: "PromptStack - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356205/45a3da00-6fda-4e67-b8cd-83e57382981b.png",
        alt: "PromptStack - Templates Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356212/98ad5cc3-d2d7-47c0-9409-bc518313974d.png",
        alt: "PromptStack - Prompt Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356344/1ae311e9-42e4-4ff5-9f08-7db6bc9defc6.png",
        alt: "PromptStack - Execute Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356281/7391e485-e7f3-4d63-8ec8-9e2cbb4f856c.png",
        alt: "PromptStack - Help Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788356353/fe668853-a43d-4e26-ba56-51b4658650d5.png",
        alt: "PromptStack - API Docs",
      },
    ],
    description:
      "Full-stack prompt library and playground for creating, organizing, searching and reusing AI prompt templates. Templates support dynamic variables like {{topic}} and can be run live against Gemini or Groq in an interactive playground. Includes a template marketplace with fork-to-library, prompt detail pages with integration snippets, and workspace analytics for prompts, templates, runs and provider usage. Data is stored in MongoDB.",
    category: ["Full-Stack", "AI", "Next.js"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN UI",
      "MongoDB",
      "Mongoose",
      "Gemini",
      "Groq",
    ],
  },
  {
    name: "Weather Forecast",
    subtitle: "Real-time weather dashboard",
    live: "https://weather-forecast-vui.vercel.app/",
    repo: "https://github.com/sanju1098/React-Weather",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1789275534/0320a567-de7b-4954-8c6e-b1d69945fbc1.png",
        alt: "Weather forecast - Home",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1789275677/8d680d3e-e397-41df-96c2-4669b5dfd306.png",
        alt: "Weather forecast - Temperatur1",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1789275715/ca51b830-0d7f-47b2-9101-76be863e1111.png",
        alt: "Weather forecast - Temperatur2",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1789275855/1b074e63-e36a-4b2e-8566-01583a5b092e.png",
        alt: "Weather forecast - Temperatur3",
      },
    ],
    description:
      "Weather dashboard for any city with current conditions, a 5-day forecast and air quality (AQI, PM2.5, PM10, NO₂, O₃) with health guidance, fetched in parallel from three OpenWeather APIs. Backgrounds change with the weather, errors show clear messages with retry, and the UI is responsive with keyboard support, ARIA labels and reduced-motion handling aimed at WCAG 2.1 AA.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Material UI",
      "Tailwind CSS",
      "TanStack Query",
      "React Router",
      "OpenWeather API",
    ],
  },
  {
    name: "BookTheShow",
    subtitle: "Movie and theater ticket booking platform",
    live: "https://booktheshow.vercel.app/",
    repo: "https://github.com/sanju1098/booktheshow",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788352146/cb89172a-0080-4bb6-bf45-2563d01e2d0e.png",
        alt: "BookTheShow - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788352160/bef2d66b-37dc-47d3-ba50-8457a2f49080.png",
        alt: "BookTheShow - Booking Page",
      },
    ],
    description:
      "BookMyShow-inspired movie ticket booking app for discovering movies and theaters across multiple cities and languages. Guests can browse freely, and signed-in users (Firebase Auth) can book tickets, keep wishlists, view booking history and get QR-based bookings.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "SCSS",
      "Firebase",
      "Firebase Auth",
      "ShadCN UI",
    ],
  },
  {
    name: "Incident Management System",
    subtitle: "Incident management API",
    repo: "https://github.com/sanju1098/incident-management-system",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788337601/f34b4e34-d9bd-4d0e-98f4-4c696aabf54c.png",
        alt: "Incident Management System API",
      },
    ],
    description:
      "Backend REST API for an incident management system. Implements JWT authentication with access tokens and HttpOnly refresh-token cookies, role-based access control (Admin, Manager, Developer, Viewer), user and team management, and Cloudinary file uploads. Requests are validated with Zod and protected with Helmet, CORS and rate limiting. Incident tracking, comments and notifications are the next modules.",
    category: ["Backend", "Node.js", "Express"],
    stack: [
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Zod",
      "Cloudinary",
      "Multer",
      "Helmet",
      "REST APIs",
    ],
  },
  {
    name: "Chatuuu",
    subtitle: "AI conversational chat platform",
    live: "https://chatuuu-ai.vercel.app/",
    repo: "https://github.com/sanju1098/chatuuu",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1793942095/277dff30-76a2-449b-a3c9-8a9dbbe7c4d6.png",
        alt: "Chatuuu UI - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1793942659/9dd70a0f-316f-4f4e-a0c7-7d5988f0165a.png",
        alt: "Chatuuu UI - Loading Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1793942139/bacf5d51-c234-497a-9256-eae21404a2b1.png",
        alt: "Chatuuu UI - Response Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1793943469/d47d8b84-1e13-4e4d-ab5a-0ae9c83bd586.png",
        alt: "Chatuuu UI - Reference Links Page",
      },
    ],
    description:
      "Lightweight AI chat app powered by Gemini 2.5 Flash, with streaming responses, drag-and-drop or paste attachments (images and PDFs render in the chat), model switching in the composer, suggested prompts, and optional reasoning and sources displays. Built from reusable chat components (prompt input, conversation, message, response, sources, loader) on the Vercel AI SDK.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel AI SDK",
      "AI Elements",
      "Gemini 2.5 Flash",
      "Radix UI",
      "Lucide React",
    ],
  },
  {
    name: "AI Studio Verse",
    subtitle: "Multi-modal AI workspace",
    live: "https://ai-studio-verse.vercel.app/",
    repo: "https://github.com/sanju1098/ai-studio-verse",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788350517/7a27b3d6-2391-4595-bc8b-dd44e9614133.png",
        alt: "AI Studio Verse - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788350523/ee96cb3f-bae5-49f6-8bf4-f735d612d92a.png",
        alt: "AI Studio Verse - Text Generator Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788350650/05d94cec-1a22-4903-ad3e-4917951f88d2.png",
        alt: "AI Studio Verse - Template Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788350552/6cfd2b16-0829-4df4-8952-3d16a4c9ff0f.png",
        alt: "AI Studio Verse - Image Analyzer Page",
      },
    ],
    description:
      "AI workspace with three tools in one streaming-platform-inspired interface: a text generator for articles and creative content, an image analyzer for visual insights, and an interactive AI chat assistant, all powered by the Gemini API. Fully responsive.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN UI",
      "Gemini API",
      "Vite",
    ],
  },
  {
    name: "TravelGenie.AI",
    subtitle: "AI-powered travel itinerary planner",
    live: "https://travel-genie-ai-gem.vercel.app/",
    repo: "https://github.com/sanju1098/travel-genie-ai",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788351407/0c898b44-de3f-4e9c-af81-b33f39b0d40e.png",
        alt: "TravelGenie - Home Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788351465/347aa602-cd3a-48c9-a6a0-bb3d095c0d82.png",
        alt: "TravelGenie - Plan Form",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788351518/e19d5b83-8130-4be4-9c8e-5b0d76d9f141.png",
        alt: "TravelGenie - Plan Page",
      },
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788351510/d9b65b26-ee8e-4078-be65-226f89fcaed3.png",
        alt: "TravelGenie - Itinerary Page",
      },
    ],
    description:
      "AI travel planner that generates a personalized itinerary from destination, dates, budget, interests and trip type, including recommended activities, stays and dining, using Google Gemini 2.5 Flash. Responsive Material UI and Tailwind interface with date pickers and React Query for request handling.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Material UI",
      "Tailwind CSS",
      "React Router",
      "React Query",
      "Gemini 2.5 Flash",
    ],
  },
  {
    name: "sleep-with-delay",
    subtitle: "TypeScript async utility package",
    live: "https://www.npmjs.com/package/sleep-with-delay",
    liveLabel: "View on npm",
    repo: "https://github.com/sanju1098/sleep-with-delay",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788353523/71ba34df-b778-4973-90ab-4527badaad22.png",
        alt: "sleep-with-delay npm package",
      },
    ],
    description:
      "Small, fully typed utility package for JavaScript and TypeScript. Provides a Promise-based sleep(ms) to pause async code and withDelay(fn, ms) to run a function after a delay, useful for tests, animations and timing control. Published on npm and bundled with Rollup.",
    stack: ["TypeScript", "JavaScript", "Node.js", "npm", "Rollup"],
  },
  {
    name: "Next Auth App",
    subtitle: "Full-stack authentication with NextAuth & MongoDB",
    repo: "https://github.com/sanju1098/next-auth-app",
    images: [
      {
        src: "https://res.cloudinary.com/dwsalphhy/image/upload/v1788357963/1f1aaf19-c305-40c3-912a-7069767c98fe.png",
        alt: "Next Auth App",
      },
    ],
    description:
      "Authentication example built with the Next.js App Router and NextAuth v5. Includes registration, email/password login, profile editing and a protected dashboard, with users stored in MongoDB through Mongoose.",
    stack: [
      "Next.js",
      "TypeScript",
      "NextAuth.js v5",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "bcryptjs",
    ],
  },
];
