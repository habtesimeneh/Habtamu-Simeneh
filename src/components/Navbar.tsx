import { Crown } from "lucide-react";

interface NavbarProps {
  onScrollTo: (sectionId: string) => void;
  onOpenBooking: () => void;
  activeSection: string;
}

export default function Navbar({ onScrollTo, onOpenBooking, activeSection }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-neutral-950/90 backdrop-blur-md border-b border-zinc-900 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo and Crown Brand */}
        <div 
          onClick={() => onScrollTo("home")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full border border-amber-500/40 flex items-center justify-center bg-zinc-900 group-hover:border-amber-400 transition-colors">
            <Crown size={20} className="text-amber-500 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div>
            <span className="font-serif italic font-bold text-white tracking-wide text-lg block leading-none">
              TSEDY <span className="text-amber-500 font-normal">HOTEL</span>
            </span>
            <div className="flex gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[9px] text-amber-500">★</span>
              ))}
            </div>
          </div>
        </div>

        {/* Elegant Link Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest">
          <button 
            onClick={() => onScrollTo("home")}
            className={`transition-colors duration-300 uppercase cursor-pointer ${activeSection === 'home' ? 'text-amber-400 border-b border-amber-500 pb-1' : 'text-neutral-400 hover:text-white'}`}
          >
            HOME
          </button>
          <button 
            onClick={() => onScrollTo("about")}
            className={`transition-colors duration-300 uppercase cursor-pointer ${activeSection === 'about' ? 'text-amber-400 border-b border-amber-500 pb-1' : 'text-neutral-400 hover:text-white'}`}
          >
            ABOUT US
          </button>
          <button 
            onClick={() => onScrollTo("rooms")}
            className={`transition-colors duration-300 uppercase cursor-pointer ${activeSection === 'rooms' ? 'text-amber-400 border-b border-amber-500 pb-1' : 'text-neutral-400 hover:text-white'}`}
          >
            ROOMS
          </button>
          <button 
            onClick={() => onScrollTo("restaurant")}
            className={`transition-colors duration-300 uppercase cursor-pointer ${activeSection === 'restaurant' ? 'text-amber-400 border-b border-amber-500 pb-1' : 'text-neutral-400 hover:text-white'}`}
          >
            RESTAURANT
          </button>
          <button 
            onClick={() => onScrollTo("reviews")}
            className={`transition-colors duration-300 uppercase cursor-pointer ${activeSection === 'reviews' ? 'text-amber-400 border-b border-amber-500 pb-1' : 'text-neutral-400 hover:text-white'}`}
          >
            REVIEWS
          </button>
          <button 
            onClick={() => onScrollTo("admin")}
            className={`transition-colors duration-300 uppercase cursor-pointer text-xs font-bold ${activeSection === 'admin' ? 'text-amber-400 border-b border-amber-400 pb-1' : 'text-amber-500/80 hover:text-amber-400'}`}
          >
            ADMIN PANEL
          </button>
        </nav>

        {/* Action button */}
        <button
          onClick={onOpenBooking}
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-mono tracking-widest text-xs font-bold uppercase rounded transition-all shadow-md shadow-amber-500/15 cursor-pointer"
        >
          BOOK NOW
        </button>
      </div>
    </header>
  );
}
