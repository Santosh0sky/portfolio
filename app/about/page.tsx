import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container px-4 md:px-6 py-12">
      <div className="flex flex-col gap-12 max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="rounded-full overflow-hidden border-4 border-primary/20 w-48 h-48 shrink-0">
            <Image
              src="/asset/pf1.JPG"
              alt="Santosh Kumar Yadav"
              width={192}
              height={192}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tighter">Santosh Kumar Yadav</h1>
            <p className="text-xl text-gray-500">Full-Stack Web Developer</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Button variant="outline" asChild>
                <Link href="/#contact">
                  Contact Me
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tighter border-b pb-2">About Me</h2>
          <p className="text-gray-500">
            I&apos;m a Full-Stack Web Developer with a B.Tech in Computer Science &amp; Engineering (7.58 CGPA, First
            Division with Honours) and prior corporate IT experience at Magic Software Pvt. Ltd. (via Myndtree
            Business Services). I build end-to-end web applications, responsive UIs, and relational REST APIs using
            React, Next.js, TypeScript, Node.js, Express, Sequelize, MySQL, and PostgreSQL/Supabase.
          </p>
          <p className="text-gray-500">
            During a planned career break, I focused exclusively on full-stack software engineering — completing
            hands-on training and shipping real-world systems including a Bloomberg-inspired real-time WebSocket
            trading terminal (SKY Market Terminal), a Supabase-backed PDF workspace, JWT-authenticated full-stack
            React + Express + MySQL apps, and modular Node.js REST APIs.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tighter border-b pb-2">Experience</h2>

          <div className="space-y-8">
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <h3 className="text-xl font-medium">Full-Stack Engineering Upskilling &amp; Independent Projects</h3>
                <span className="text-sm text-gray-500">Sep 2023 – Present</span>
              </div>
              <p className="text-gray-500">
                Dedicated career break focused on full-stack web engineering (Sharpener Tech backend/full-stack track &amp;
                independent product builds). Built and deployed applications using Next.js 15/16, React 19, TypeScript,
                Redux Toolkit (RTK Query), Node.js, Express 5, Sequelize, MySQL, and Supabase.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <h3 className="text-xl font-medium">
                  DM Trainee (Web &amp; Digital Delivery) — Myndtree Business Services (Client: Magic Software Pvt. Ltd.)
                </h3>
                <span className="text-sm text-gray-500">Jan 2022 – Aug 2023</span>
              </div>
              <p className="text-gray-500">
                Deployed at Magic Software Pvt. Ltd. (Noida) across multiple web and digital delivery projects.
                Maintained cross-browser and cross-platform compatibility, resolved recurring technical issues with a
                reusable resolution knowledge base, collaborated with engineering teams ahead of releases, and helped
                onboard new team members.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tighter border-b pb-2">Education</h2>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
              <h3 className="text-xl font-medium">B.Tech in Computer Science &amp; Engineering</h3>
              <span className="text-sm text-gray-500">2016 – 2020</span>
            </div>
            <p className="text-gray-500">
              G.L. Bajaj Institute of Technology &amp; Management (AKTU) — CGPA: 7.58 / 10 (First Division with Honours)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
