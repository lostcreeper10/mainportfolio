import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const socials = [
    { name: "LinkedIn", href: "#", icon: "/linkedin.png" },
    { name: "GitHub", href: "#", icon: "/github.png" },
    { name: "Facebook", href: "#", icon: "/facebook.png" },
    { name: "Instagram", href: "#", icon: "/instagram.png" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />

      <main className="max-w-3xl mx-auto px-6 mt-16 flex flex-col items-center">
        
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
            Let{"’"}s Work<br />Together
          </h1>
        </div>

        <div className="flex gap-4 md:gap-6 mb-12">
          {socials.map((social) => (
            <a 
              key={social.name}
              href={social.href} 
              className="relative w-14 h-14 md:w-16 md:h-16 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex items-center justify-center overflow-hidden p-3"
            >
              <div className="relative w-full h-full">
                <Image 
                  src={social.icon} 
                  alt={social.name}
                  fill
                  className="object-contain"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="w-full bg-[#D9D9D9] rounded-[2.5rem] p-8 md:p-12 border border-slate-300 shadow-sm">
          
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-slate-900 p-2.5 rounded-full">
               <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Lets get in touch</h2>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">First Name</label>
                <input 
                  type="text" 
                  className="w-full h-14 px-6 rounded-2xl bg-white border-none shadow-inner focus:ring-2 focus:ring-slate-400 outline-none transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Last Name</label>
                <input 
                  type="text" 
                  className="w-full h-14 px-6 rounded-2xl bg-white border-none shadow-inner focus:ring-2 focus:ring-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
              <input 
                type="email" 
                className="w-full h-14 px-6 rounded-2xl bg-white border-none shadow-inner focus:ring-2 focus:ring-slate-400 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
              <textarea 
                rows={5}
                className="w-full p-6 rounded-3xl bg-white border-none shadow-inner focus:ring-2 focus:ring-slate-400 outline-none transition-all resize-none"
              ></textarea>
            </div>

            <Button className="w-full h-16 rounded-2xl bg-slate-900 text-lg font-bold hover:bg-slate-800 shadow-xl active:scale-[0.98] transition-all mt-4 cursor-pointer text-white" size="lg">
              Send Message
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}