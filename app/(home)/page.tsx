import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/common/ProjectCards";

export default function Home() {
  const projects = [
    {
      title: "Creeper E-commerce Platform",
      description: "A full-stack online store with secure checkout and real-time inventory management.",
      tags: ["Next.js", "Tailwind", "Express", "Prisma", "NeonDB"],
      image: "/creeper.png",
      links: { demo: "#", github: "https://github.com/lostcreeper10/sales-report" }
    },
    {
      title: "Portfolio Website",
      description: "A clean, minimal portfolio designed to showcase creative work and technical skills.",
      tags: ["Next.js", "Tailwind CSS",],
      image: "/profile.jpg",
      links: { demo: "#", github: "jameboyescartin.vercel.app" }
    },
    {
      title: "Sales Management System",
      description: "A robust platform for tracking sales, managing customer relationships, and analyzing performance metrics.",
      tags: ["TypeScript", "Node.js", "Prisma"],
      image: "/sales.jpg",
      links: { demo: "#", github: "https://github.com" }
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-6xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] shrink-0">
          <Image
            src="/profile.jpg"
            alt="Jameboy Escartin"
            fill
            priority
            className="rounded-full border-4 border-gray-300 object-cover shadow-lg"
          />
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Hi, I{"'"}m Jameboy Escartin
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            I{"'"}m a passionate software developer with a knack for creating innovative solutions. 
            With experience in various programming languages and frameworks, I enjoy tackling 
            complex problems and building user-friendly applications.
          </p>

          <Button className="cursor-pointer text-white bg-slate-900 hover:bg-slate-800 px-8 py-6 text-lg rounded-xl" size="lg">
            View My Projects
          </Button>
        </div>
      </main>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-3xl font-bold text-gray-900 text-center relative mb-4">
            Recent Projects
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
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