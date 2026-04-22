import { Globe, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-slate-200 py-12">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="text-lg font-bold text-primary uppercase tracking-wider">
              PureDental Precision Care
            </div>
            <div className="text-[10px] uppercase font-semibold text-on-surface-variant tracking-widest opacity-80">
              © 2024 PureDental Precision Care. All rights reserved.
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-[11px] uppercase font-semibold text-on-surface-variant tracking-wide">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Patient Rights</a>
            <a href="#" className="hover:text-primary transition-colors">Insurance Partners</a>
          </div>
          
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-on-surface-variant hover:text-primary transition-all cursor-pointer">
              <Globe className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-on-surface-variant hover:text-primary transition-all cursor-pointer">
              <Mail className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
