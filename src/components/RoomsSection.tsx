import { Room } from "../types";
import { Users, Wifi, Shield, Tv, Wind, Coffee } from "lucide-react";

interface RoomsSectionProps {
  rooms: Room[];
  onBookRoom: (room: Room) => void;
}

export default function RoomsSection({ rooms, onBookRoom }: RoomsSectionProps) {
  // Map standard string keys to simple icon elements
  const renderAmenityIcon = (amenity: string) => {
    const norm = amenity.toLowerCase();
    if (norm.includes("wifi")) return <Wifi size={13} className="text-amber-500/80" />;
    if (norm.includes("butler") || norm.includes("concierge")) return <Users size={13} className="text-amber-500/80" />;
    if (norm.includes("safety") || norm.includes("safe") || norm.includes("shield")) return <Shield size={13} className="text-amber-500/80" />;
    if (norm.includes("tv") || norm.includes("screen")) return <Tv size={13} className="text-amber-500/80" />;
    if (norm.includes("air") || norm.includes("wind")) return <Wind size={13} className="text-amber-500/80" />;
    if (norm.includes("coffee") || norm.includes("dining")) return <Coffee size={13} className="text-amber-500/80" />;

    return <Wifi size={13} className="text-amber-500/80" />;
  };

  return (
    <section id="rooms" className="bg-zinc-950 py-24 px-6 md:px-12 lg:px-24 border-b border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title Grid */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-amber-500 tracking-[0.2em] uppercase block mb-2">
            OUR ROOMS
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white">
            EXPLORE OUR <span className="italic text-amber-400 font-serif font-light">ROOMS</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/60 mx-auto mt-4" />
          <p className="text-zinc-500 text-xs font-mono max-w-md mx-auto mt-3 uppercase tracking-wider">
            Curated hospitality layouts backed by SQLite table queries
          </p>
        </div>

        {/* Rooms Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room) => {
            const listAmenities = room.amenities.split(",").slice(0, 4);
            return (
              <div 
                key={room.id}
                className="bg-neutral-900/40 border border-zinc-900 rounded overflow-hidden group hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo frame with hover zoom */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={room.image_url} 
                    alt={room.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {room.featured === 1 && (
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-amber-500/90 text-[10px] font-mono tracking-wider font-semibold uppercase text-neutral-950 rounded">
                      DELUXE CHOICE
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/80 to-transparent p-4 flex justify-between items-end">
                    <span className="text-xs font-mono text-white/90">
                      Cap: {room.capacity} {room.capacity > 1 ? "Guests" : "Guest"}
                    </span>
                  </div>
                </div>

                {/* Info and Amenities */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium text-white group-hover:text-amber-400 transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-amber-400 font-mono text-sm font-semibold">
                      ${room.price} / Night
                    </p>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-3">
                      {room.description}
                    </p>
                  </div>

                  {/* Icon details ribbon */}
                  <div className="mt-6 pt-4 border-t border-zinc-900/60">
                    <div className="flex flex-wrap gap-2.5 mb-6">
                      {listAmenities.map((am, idx) => (
                        <div 
                          key={idx}
                          title={am}
                          className="flex items-center gap-1 px-2 py-1 rounded bg-zinc-950 border border-zinc-900 text-[10px] font-mono text-zinc-400"
                        >
                          {renderAmenityIcon(am)}
                          <span className="truncate max-w-[65px]">{am.trim()}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => onBookRoom(room)}
                      className="w-full py-2.5 bg-amber-500 text-neutral-950 hover:bg-amber-400 font-mono tracking-widest text-[10px] uppercase font-bold rounded transition-colors duration-300 cursor-pointer"
                    >
                      VIEW DETAILS
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
