import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import { User, Briefcase, Lightbulb, Eye, Download } from "lucide-react";


export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />

      <main className="max-w-6xl mx-auto px-6 mt-10">
        <div className="relative mb-28">
          {/* Cover Photo*/}
          <div className="relative w-full h-64 md:h-80 rounded-3xl shadow-lg border border-gray-200 overflow-hidden bg-gray-100">
            <Image 
              src="/profile.jpg" 
              alt="Cover Photo"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Profile Picture */}
          <div className="absolute -bottom-16 left-10">
            <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-white">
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
          <section className="lg:col-span-8 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">About Me</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
              <p>
               I{"’"}m a passionate Full-Stack Developer from Cebu, Philippines with a strong
foundation in modern web technologies including React.js, Next.js,
Node.js, Prisma, PostgreSQL, and Tailwind CSS. I build fast, responsive,
and scalable web applications from idea to deployment.
              </p>
            </div>

           <div className="mt-10 flex flex-wrap gap-4">
  <a 
    href="/resume.pdf" 
    target="_blank" 
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition-all font-semibold active:scale-95"
  >
    <Eye className="w-5 h-5" /> View Resume
  </a>
  <a 
    href="/resume.pdf" 
    download="Jameboy_Escartin_Resume.pdf"
    className="inline-flex items-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-50 transition-all font-semibold active:scale-95"
  >
    <Download className="w-5 h-5" /> Download
  </a>
</div>
          </section>

          {/* Experience */}
          <section className="lg:col-span-4 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">Experience</h2>
            </div>
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-slate-100">
                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1.5" />
                <h3 className="font-bold text-slate-900 leading-tight">Web Developer</h3>
                <p className="text-sm text-slate-500">2026 - Present</p>
              </div>
              <div className="relative pl-6 border-l-2 border-slate-100">
                <div className="absolute w-3 h-3 bg-slate-300 rounded-full -left-[7px] top-1.5" />
                <h3 className="font-bold text-slate-900 leading-tight">Graphic Designer</h3>
                <p className="text-sm text-slate-500">2024 - 2025</p>
              </div>
              <div className="relative pl-6 border-l-2 border-slate-100">
                <div className="absolute w-3 h-3 bg-slate-300 rounded-full -left-[7px] top-1.5" />
                <h3 className="font-bold text-slate-900 leading-tight">Hardware Technician</h3>
                <p className="text-sm text-slate-500">2023 - 2024</p>
              </div>
            </div>
          </section>

          {/* Skills*/}
          <section className="lg:col-span-12 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <Lightbulb className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">Skills</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['React', 'Next.js', 'Express.js' , 'PostgreSQL', 'Prisma', 'PHP', 'Tailwind CSS', 'WordPress', 'Figma'].map((skill) => (
                <div key={skill} className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center font-bold text-slate-700">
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