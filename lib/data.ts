import type { Project } from "./types"

export const sampleProjects: Project[] = [
  {
    id: 1,
    title: "PDF Workspace — Uploader & Annotator",
    description:
      "Full-stack PDF management platform featuring Supabase SSR authentication, folder organization, drag-and-drop uploads, zoom/rotate viewer, annotations, dark/light themes, and RTK Query API caching.",
    technologies: ["Next.js 16", "TypeScript", "React 19", "Supabase", "RTK Query", "Tailwind CSS"],
    image: "/asset/PdfUploader.svg",
    githubUrl: "https://github.com/Santosh0sky/pdfuploader",
    liveUrl: "https://v0-pdf-upload-viewer.vercel.app/",
  },
  {
    id: 2,
    title: "Appointment Booking System",
    description:
      "Full-stack appointment scheduling web app combining a React 19 + Vite frontend with an MVC Node.js, Express 5, Sequelize ORM, and MySQL REST API backend.",
    technologies: ["React 19", "Node.js", "Express 5", "Sequelize", "MySQL", "Vite"],
    image: "/asset/AppointmentApp.svg",
    githubUrl: "https://github.com/Santosh0sky/appointmentBookingApp",
  },
  {
    id: 3,
    title: "Bus Booking & Payment REST API",
    description:
      "Relational backend service engineered with Node.js, Express 5, Sequelize ORM, and MySQL modeling Users, Buses, Bookings, and Payments with modular controllers and routes.",
    technologies: ["Node.js", "Express 5", "Sequelize", "MySQL", "REST API"],
    image: "/asset/BusBooking.svg",
    githubUrl: "https://github.com/Santosh0sky/busbooking",
  },
  {
    id: 4,
    title: "Destination Picker App",
    description:
      "Geolocation-aware trip planner that sorts travel destinations by distance from the user's current location with interactive add/remove trip list management.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite", "Vercel"],
    image: "/asset/DestinationPicker.png",
    githubUrl: "https://github.com/Santosh0sky/destinationPicker",
    liveUrl: "https://destination-picker-zeta.vercel.app/",
  },
  {
    id: 5,
    title: "Project Management System",
    description:
      "Interactive project and task tracking web application supporting project creation, task lists, and clean component-driven state updates.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    image: "/asset/ProjectManage.png",
    githubUrl: "https://github.com/Santosh0sky/ReactProjectManger",
    liveUrl: "https://react-project-manger.vercel.app/",
  },
  {
    id: 6,
    title: "Online Shop Demo App",
    description:
      "E-commerce storefront demo featuring responsive product catalog browsing and interactive shopping cart management.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    image: "/asset/OnlineShop.png",
    githubUrl: "https://github.com/Santosh0sky/onlineShopDemo",
    liveUrl: "https://online-shop-demo-gamma.vercel.app/",
  },
]
