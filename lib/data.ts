import type { Project } from "./types"

export const sampleProjects: Project[] = [
  {
    id: 1,
    title: "SKY Market Terminal — Trading & Analytics",
    category: "Full-Stack",
    description:
      "Bloomberg-inspired keyboard-first, multi-panel full-stack trading & market intelligence terminal covering NSE India, NASDAQ US, and 24×7 Crypto with 60 FPS live candlestick charting, WebSocket streaming, paper-trading OMS/matching engine, and Dual-Balance P&L ledger.",
    highlights: [
      "Built a TypeScript monorepo (@sky/shared, @sky/server, @sky/web) with Next.js 15, TradingView Lightweight Charts, Zustand + requestAnimationFrame 60 FPS tick batching, and 12 Bloomberg-style modules (GP, MON, OB, ORD, PORT, BLOT, DES, FA, SCAN, NEWS, ALRT, HELP)",
      "Engineered Express 5 + ws WebSocket Gateway, Pre-Trade Risk Controls (Idempotency-Key, ±20% circuit band), FIFO Limit & Stop-Loss matching engine, decimal.js Dual-Balance Cash Ledger, and WORM Audit Logs",
      "Shipped 1-Click Demo login, GitHub Actions CI, Prisma/TimescaleDB + Docker production blueprints, and resilient live deployment on Vercel",
    ],
    technologies: ["Next.js 15", "TypeScript", "WebSockets", "Node.js", "Express 5", "Zustand", "Lightweight Charts"],
    image: "/asset/SkyTerminal.svg",
    githubUrl: "https://github.com/Santosh0sky/sky-terminal",
    liveUrl: "https://sky-terminal.vercel.app/",
  },
  {
    id: 2,
    title: "PDF Workspace — Uploader & Annotator",
    category: "Full-Stack",
    description:
      "Full-stack PDF management platform featuring Supabase SSR authentication, folder organization, drag-and-drop uploads, zoom/rotate viewer, annotations, dark/light themes, and RTK Query API caching.",
    highlights: [
      "Built Next.js 16 App Router REST endpoints (/api/pdfs, /api/folders, /api/annotations, /api/auth/logout) backed by Supabase PostgreSQL & Storage",
      "Integrated Redux Toolkit & RTK Query for automatic client caching and optimistic UI synchronization",
      "Implemented interactive PDF rendering and persistent annotations using pdfjs-dist, pdf-lib, and Zod validation",
    ],
    technologies: ["Next.js 16", "TypeScript", "React 19", "Supabase", "RTK Query", "Tailwind CSS"],
    image: "/asset/PdfUploader.svg",
    githubUrl: "https://github.com/Santosh0sky/pdfuploader",
    liveUrl: "https://v0-pdf-upload-viewer.vercel.app/",
  },
  {
    id: 3,
    title: "Appointment Booking System",
    category: "Full-Stack",
    description:
      "Full-stack appointment scheduling platform pairing a React 19 + Vite dashboard with a JWT-authenticated Node.js, Express 5, Sequelize ORM, and MySQL REST API.",
    highlights: [
      "Implemented JWT Bearer authentication with salted scrypt password hashing (/api/auth/register, /login, /me) and owner-scoped booking access",
      "Built server-side search, status filtering (scheduled/completed/cancelled), pagination, summary KPIs, and an OpenAPI 3.0 spec at /api/docs",
      "Engineered relational Users <-> Appointments Sequelize models, centralized AppError handling, env-driven config, and Render deployment blueprint",
    ],
    technologies: ["React 19", "Node.js", "Express 5", "Sequelize", "MySQL", "JWT", "Vite"],
    image: "/asset/AppointmentApp.svg",
    githubUrl: "https://github.com/Santosh0sky/appointmentBookingApp",
  },
  {
    id: 4,
    title: "Cricket Player Info & Career Stats",
    category: "Full-Stack",
    description:
      "Full-stack player directory and career statistics manager pairing a React 19 frontend with a Node.js, Express 5, Sequelize ORM, and MySQL REST API supporting CRUD operations and live search.",
    highlights: [
      "Designed relational Players table tracking matches, runs, fifties, centuries, wickets, and career profiles",
      "Built dedicated REST endpoints (/api/players, /api/players/search, /api/players/:id) with Sequelize ORM",
      "Connected React 19 frontend for instant player search, profile creation, inline editing, and deletion",
    ],
    technologies: ["React 19", "Node.js", "Express 5", "Sequelize", "MySQL", "REST API"],
    image: "/asset/PlayerInfo.svg",
    githubUrl: "https://github.com/Santosh0sky/playersInfo",
  },
  {
    id: 5,
    title: "Bus Booking & Payment REST API",
    category: "Backend",
    description:
      "Relational backend service engineered with Node.js, Express 5, Sequelize ORM, and MySQL modeling Users, Buses, Bookings, and Payments with modular controllers and routes.",
    highlights: [
      "Modeled foreign-key relational associations linking Users, Buses, Bookings, and Payments in MySQL",
      "Implemented seat-availability filtering (/buses/available/:seats) and joined user/bus booking lookups",
      "Added idempotent sample data seeding and modular controller/route separation",
    ],
    technologies: ["Node.js", "Express 5", "Sequelize", "MySQL", "REST API"],
    image: "/asset/BusBooking.svg",
    githubUrl: "https://github.com/Santosh0sky/busbooking",
  },
  {
    id: 6,
    title: "E-Commerce Layered Backend API",
    category: "Backend",
    description:
      "Modular Node.js + Express 5 e-commerce backend demonstrating strict layered architecture (routes → controllers → services) and centralized operational error handling via custom AppError middleware.",
    highlights: [
      "Structured decoupled routes, controllers, and service layers across Users, Products, and Cart domains",
      "Implemented centralized global Express error middleware with a reusable AppError class",
      "Built clean RESTful resource routing designed for seamless SQL/ORM persistence scaling",
    ],
    technologies: ["Node.js", "Express 5", "Layered Architecture", "REST API", "Error Middleware"],
    image: "/asset/EcommBackend.svg",
    githubUrl: "https://github.com/Santosh0sky/ecommbackend",
  },
]
