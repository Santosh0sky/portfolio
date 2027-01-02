export interface Project {
  id: number
  title: string
  category?: "Full-Stack" | "Backend" | "Frontend"
  description: string
  highlights?: string[]
  technologies: string[]
  image: string
  githubUrl?: string
  liveUrl?: string
}

