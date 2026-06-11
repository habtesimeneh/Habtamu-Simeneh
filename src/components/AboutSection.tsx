import { ShieldCheck, Utensils, Wifi, Clock } from "lucide-react";

export default function AboutSection() {
  const pillars = [
    {
      icon: <ShieldCheck className="text-amber-500" size={24} />,
      title: "Luxury Rooms & Suites",
      desc: "Impeccably designed interiors with private fountain balconies.",
    },
    {
      icon: <Utensils className="text-amber-500" size={24} />,
      title: "Restaurant & Bar",
      desc: "Exotic culinary creations by premier executive chefs.",
    },
    {
      icon: <Wifi className="text-amber-500" size={24} />,
      title: "Free Wi-Fi Access",
      desc: "High-speed optical fiber for direct video rendering or development streams.",
    },
    {
      icon: <Clock className="text-amber-500" size={24} />,
      title: "24/7 Room Service",
      desc: "Prompt luxury concierge dispatch at any hour, day or night.",
    },
  ];

  return (
    <section id="about" className="bg-zinc-950 py-24 px-6 md:px-12 lg:px-24 border-b border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Grid Showcase matching your screenshot layout */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4">
          <div className="col-span-7 aspect-[4/5] rounded overflow-hidden shadow-2xl border border-zinc-900">
            <img 
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" 
              alt="Tsedy Hotel Pool Side" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-4">
            <div className="aspect-square rounded overflow-hidden shadow-2xl border border-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" 
                alt="Tsedy Hotel Standard Room" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[4/5] rounded overflow-hidden shadow-2xl border border-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80" 
                alt="Tsedy Hotel Lounge" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Right Details Block */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <span className="font-mono text-xs text-amber-500 tracking-[0.2em] uppercase block mb-2">
              ABOUT US
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">
              Welcome To <span className="italic text-amber-400 font-serif font-light">Tsedy Hotel</span>
            </h2>
            <div className="w-16 h-[1px] bg-amber-500/60 mt-4" />
          </div>

          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
            Tsedy Hotel is a premier destination for both business and leisure travelers. We offer exceptional service, comfortable rooms, delicious dining, and modern facilities to make your stay memorable.
          </p>

          {/* Pillars List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((item, index) => (
              <div key={index} className="flex gap-4 items-start group">
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded group-hover:border-amber-500/40 transition-colors shrink-0">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-white group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 font-light leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Action */}
          <div>
            <button 
              onClick={() => {
                const element = document.getElementById("restaurant");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 bg-neutral-900 hover:bg-neutral-800 text-amber-400 border border-zinc-800 rounded text-xs font-mono tracking-widest uppercase transition-colors shrink-0 cursor-pointer"
            >
              DISCOVER MORE
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
