import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/common/ProjectCards";

export default function Home() {
  const projects = [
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
      links: { demo: "#", github: "jameboyescartin.vercel.app" }
    },
    {
      slug: "sales-management",
      title: "Sales Management System",
      description: "A robust platform for tracking sales, managing customer relationships, and analyzing performance metrics.",
      tags: ["TypeScript", "Node.js", "Prisma"],
      image: "/sales.jpg",
      links: { demo: "#", github: "https://github.com" }
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header />

      <main className="max-w-6xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] shrink-0">
          <Image
            src="/profile.jpg"
            alt="Jameboy Escartin"
            fill
            priority
            className="rounded-full border-4 border-border object-cover shadow-xl"
          />
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          {/* CHANGED: text-gray-900 -> text-foreground */}
          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Hi, I{"'"}m Jameboy Escartin
          </h1>          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            I{"'"}m a passionate software developer with a knack for creating innovative solutions. 
            With experience in various programming languages and frameworks, I enjoy tackling 
            complex problems and building user-friendly applications.
          </p>

          <Link href="/project">
            <Button className=" cursor-pointer rounded-xl px-8 py-7 text-lg font-bold shadow-lg" size="lg">
              View My Projects
            </Button>
          </Link>
        </div>
      </main>

      <section className="bg-muted/30 py-20 border-t border-border">
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-3xl font-bold text-center mb-4">
            Recent Projects
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            A collection of my latest work, crafted with passion and modern web technologies. 
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}