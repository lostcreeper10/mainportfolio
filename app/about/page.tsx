import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import Link from "next/link";
import { User, Briefcase, Lightbulb, Eye, Download } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20 transition-colors duration-300">
      <Header />

      <main className="max-w-6xl mx-auto px-6 mt-10">
        <div className="relative mb-28">
          {/* Cover Photo*/}
          <div className="relative w-full h-64 md:h-80 rounded-[2rem] shadow-lg border border-border overflow-hidden bg-muted">
            <Image 
              src="/profile.jpg" 
              alt="Cover Photo"
              fill
              priority
              className="object-cover opacity-80"
            />
          </div>

          {/* Profile Picture*/}
          <div className="absolute -bottom-16 left-10">
            <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-full border-[6px] border-background shadow-xl overflow-hidden bg-muted">
              <Image 
                src="/profile.jpg"
                alt="Jameboy Escartin"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* About Me */}
          <section className="lg:col-span-8 bg-card rounded-[2rem] p-8 md:p-12 shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">About Me</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                I{"’"}m a passionate Full-Stack Developer from Cebu, Philippines with a strong
                foundation in modern web technologies including React.js, Next.js,
                Node.js, Prisma, PostgreSQL, and Tailwind CSS. I build fast, responsive,
                and scalable web applications from idea to deployment.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link 
                href="/about/web-developer" 
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl hover:opacity-90 transition-all font-bold active:scale-95 shadow-lg"
              >
                <Eye className="w-5 h-5" /> View Resume
              </Link>

              <a 
                href="/resume.pdf" 
                download="Jameboy_Escartin_Resume.pdf"
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground border border-border px-8 py-4 rounded-2xl hover:bg-secondary/80 transition-all font-bold active:scale-95"
              >
                <Download className="w-5 h-5" /> Download PDF
              </a>
            </div>
          </section>

          <section className="lg:col-span-4 bg-card rounded-[2rem] p-8 shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">Experience</h2>
            </div>
            <div className="space-y-8">
              <div className="relative pl-6 border-l-2 border-border">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <h3 className="font-bold leading-tight">Web Developer</h3>
                <p className="text-sm text-muted-foreground">2026 - Present</p>
              </div>
              <div className="relative pl-6 border-l-2 border-border">
                <div className="absolute w-3 h-3 bg-muted-foreground/30 rounded-full -left-[7px] top-1.5" />
                <h3 className="font-bold leading-tight">Graphic Designer</h3>
                <p className="text-sm text-muted-foreground">2024 - 2025</p>
              </div>
              <div className="relative pl-6 border-l-2 border-border">
                <div className="absolute w-3 h-3 bg-muted-foreground/30 rounded-full -left-[7px] top-1.5" />
                <h3 className="font-bold leading-tight">Hardware Technician</h3>
                <p className="text-sm text-muted-foreground">2023 - 2024</p>
              </div>
            </div>
          </section>

          <section className="lg:col-span-12 bg-card rounded-[2rem] p-8 md:p-12 shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-8">
              <Lightbulb className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">Technical Skills</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {['React', 'Next.js', 'Express.js' , 'PostgreSQL', 'Prisma', 'PHP', 'Tailwind CSS', 'WordPress', 'Figma', 'TypeScript'].map((skill) => (
                <div key={skill} className="p-4 rounded-2xl bg-secondary text-secondary-foreground border border-border text-center font-bold transition-all hover:scale-105 hover:border-primary/50">
                  {skill}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}