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
    <div className="min-h-screen bg-background text-foreground pb-20 transition-colors duration-300">
      <Header />

      <main className="max-w-3xl mx-auto px-6 mt-16 flex flex-col items-center">
        
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Let{"’"}s Work<br />Together
          </h1>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 md:gap-6 mb-12">
          {socials.map((social) => (
            <a 
              key={social.name}
              href={social.href} 
              className="relative w-14 h-14 md:w-16 md:h-16 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex items-center justify-center overflow-hidden p-3"
            >
              <div className="relative w-full h-full dark:invert dark:brightness-100">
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

        {/* Contact Form Card */}
        <div className="w-full bg-muted/50 rounded-[2.5rem] p-8 md:p-12 border border-border shadow-sm">
          
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-primary p-2.5 rounded-full">
               <MessageCircle className="w-5 h-5 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold">Let{"'"}s get in touch</h2>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-80 ml-1">First Name</label>
                <input 
                  type="text" 
                  placeholder="John"
                  className="w-full h-14 px-6 rounded-2xl bg-background border border-border shadow-inner focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/50"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-80 ml-1">Last Name</label>
                <input 
                  type="text" 
                  placeholder="Doe"
                  className="w-full h-14 px-6 rounded-2xl bg-background border border-border shadow-inner focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold opacity-80 ml-1">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full h-14 px-6 rounded-2xl bg-background border border-border shadow-inner focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold opacity-80 ml-1">Message</label>
              <textarea 
                rows={5}
                placeholder="How can I help you?"
                className="w-full p-6 rounded-3xl bg-background border border-border shadow-inner focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-muted-foreground/50"
              ></textarea>
            </div>

            <Button className="w-full h-16 rounded-2xl text-lg font-bold shadow-xl active:scale-[0.98] transition-all mt-4 cursor-pointer" size="lg">
              Send Message
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}