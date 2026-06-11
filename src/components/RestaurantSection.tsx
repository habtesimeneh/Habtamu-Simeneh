import { useState } from "react";
import { Coffee, RotateCcw } from "lucide-react";

export default function RestaurantSection() {
  const [activeMenuTab, setActiveMenuTab] = useState("Main");

  const menuItems: Record<string, Array<{ name: string; desc: string; price: string }>> = {
    Main: [
      { name: "Sizzling Gourmet Kitfo", desc: "Premium hand-minced lean beef seasoned with cardamom-scented clarified butter and proprietary hot chili blend.", price: "$28" },
      { name: "Dry-Aged Ribeye Steak", desc: "A flawless 14oz ribeye cut accompanied by dynamic red-wine reducers and roasted garden rosemary.", price: "$42" },
      { name: "Tsedy Premium Sea Bass", desc: "Pan-roasted ocean sea bass nested on buttered asparagus bundles and light lemon-dill emulsions.", price: "$35" },
    ],
    Breakfast: [
      { name: "Royal Eggs Benedict", desc: "Two organic poached eggs nested on dynamic smoked salmon, English toast bread, and rich hollandaise glaze.", price: "$18" },
      { name: "Fountain Side Fresh Pastry", desc: "Croissants baked with local butter infusions, accompanied by seasonal forest preserve and wild honey.", price: "$14" },
    ],
    Liquor: [
      { name: "Vintaged Tej Wine Carafe", desc: "Proprietary fermented organic honey wine aged delicately for deep sweet, complex, traditional notes.", price: "$16" },
      { name: "Bespoke Smoky Negroni", desc: "Crafted complex botanical gin, sweet vermouth, smoked and served with flamed citrus rinds.", price: "$20" },
    ],
  };

  return (
    <section id="restaurant" className="bg-zinc-950 py-24 px-6 md:px-12 lg:px-24 border-b border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side Menu */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="font-mono text-xs text-amber-500 tracking-[0.2em] uppercase block mb-2">
              TSD RESIDENCY RESTAURANT & BAR
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white">
              Gourmet <span className="italic text-amber-400 font-serif font-light">Fine Dining</span>
            </h2>
            <div className="w-16 h-[1px] bg-amber-500/60 mt-4" />
          </div>

          <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed max-w-xl">
            Savour a masterfully orchestrated collision of international cooking techniques and Ethiopian organic flavors. Every plate is constructed with precision, matching our strict hospitality principles.
          </p>

          {/* Menu Category Selection Tabs */}
          <div className="flex border-b border-zinc-900 pb-1 gap-4">
            {["Main", "Breakfast", "Liquor"].map((t) => (
              <button
                key={t}
                onClick={() => setActiveMenuTab(t)}
                className={`text-xs font-mono tracking-wider uppercase pb-2 transition-all cursor-pointer ${
                  activeMenuTab === t 
                    ? "text-amber-500 border-b-2 border-amber-500 font-bold" 
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {t === "Liquor" ? "Wines & Cocktail Lounge" : `${t} Menu`}
              </button>
            ))}
          </div>

          {/* Active list display */}
          <div className="space-y-6">
            {menuItems[activeMenuTab]?.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start gap-4 pb-4 border-b border-zinc-900/40 last:border-0 group">
                <div className="space-y-1 flex-grow">
                  <h4 className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-500 font-light leading-relaxed max-w-lg">
                    {item.desc}
                  </p>
                </div>
                <span className="text-sm font-mono font-bold text-amber-400 shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* Right Side Image Panel */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-amber-500/5 blur-3xl pointer-events-none" />
          <div className="border border-zinc-900 rounded p-3 bg-zinc-950">
            <div className="aspect-[4/5] rounded overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" 
                alt="Tsedy Fine Dining Table Setup" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent h-full flex items-end p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-amber-500 text-neutral-900">
                    <Coffee size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-400 uppercase leading-none">Michelin Rated Dining</p>
                    <p className="text-sm font-serif italic text-white mt-0.5">Tsedy Gourmet Residency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
