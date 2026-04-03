import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#D9D9D9] py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="space-y-4">
            <div className="h-4 w-32 bg-slate-400 rounded-full mb-6">Jameboy Escartin</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Building digital experiences with a focus on clean code and elegant design.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">About</Link></li>
              <li><Link href="/project" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Projects</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-2">
              <li className="text-sm text-slate-600">Web Development</li>
              <li className="text-sm text-slate-600">UI/UX Design</li>
              <li className="text-sm text-slate-600">WordPress CMS</li>
            </ul>
          </div>

          <div className="space-y-6">
             <h4 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Connect</h4>
             <div className="space-y-4">

                {/* Facebook */}
                <a href="#" className="flex items-center gap-3 group">
                  <div className="relative w-6 h-6 grayscale group-hover:grayscale-0 transition-all">
                    <Image src="/facebook.png" alt="Facebook" fill className="object-contain" />
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">Facebook</span>
                </a>

                {/* Instagram */}
                <a href="#" className="flex items-center gap-3 group">
                  <div className="relative w-6 h-6 grayscale group-hover:grayscale-0 transition-all">
                    <Image src="/instagram.png" alt="Instagram" fill className="object-contain" />
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">Instagram</span>
                </a>

                {/* LinkedIn */}
                <a href="#" className="flex items-center gap-3 group">
                  <div className="relative w-6 h-6 grayscale group-hover:grayscale-0 transition-all">
                    <Image src="/linkedin.png" alt="LinkedIn" fill className="object-contain" />
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">LinkedIn</span>
                </a>

                {/* GitHub */}
                <a href="#" className="flex items-center gap-3 group">
                  <div className="relative w-6 h-6 grayscale group-hover:grayscale-0 transition-all">
                    <Image src="/github.png" alt="GitHub" fill className="object-contain" />
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">GitHub</span>
                </a>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-300 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Jameboy Escartin. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Cordova, Philippines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}