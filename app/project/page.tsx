import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ProjectCard } from "@/components/common/ProjectCards";

const myProjects = [
  {
    slug: "creeper-ecommerce",
    title: "Creeper E-commerce Platform",
    description: "A full-stack online store with secure checkout and real-time inventory management.",
    tags: ["Next.js", "Tailwind", "Express", "Prisma", "NeonDB"],
    image: "/creeper.png",
    links: { demo: "#", github: "https://github.com/lostcreeper10/sales-report" }
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    description: "A clean, minimal portfolio designed to showcase creative work and technical skills.",
    tags: ["Next.js", "Tailwind CSS"],
    image: "/profile.jpg",
    links: { demo: "https://jameboyescartin.vercel.app", github: "#" }
  },
  {
    slug: "sales-management",
    title: "Sales Management System",
    description: "A robust platform for tracking sales, managing customer relationships, and analyzing performance metrics.",
    tags: ["TypeScript", "Node.js", "Prisma"],
    image: "/sales.jpg",
    links: { demo: "#", github: "https://github.com" }
  },
];

export default function ProjectsPage() {
  return (
    /* CHANGED: bg-slate-50 -> bg-background | text-slate-900 -> text-foreground */
    <div className="min-h-screen bg-background text-foreground pb-20 transition-colors duration-300">
      <Header />
      <main className="max-w-6xl mx-auto px-6 mt-16">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight">
            My Projects
          </h1>
          {/* CHANGED: bg-primary is fine if defined in your theme, otherwise use bg-foreground */}
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}