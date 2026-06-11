import { Calendar, Users, Home, Play } from "lucide-react";
import { useState } from "react";
import { Room } from "../types";

interface HotelHeroProps {
  rooms: Room[];
  onQuickBook: (params: { checkIn: string; checkOut: string; guests: number; roomId: number }) => void;
}

export default function HotelHero({ rooms, onQuickBook }: HotelHeroProps) {
  // Setup nice defaults for check availability bar
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);

  const [checkIn, setCheckIn] = useState(tomorrow.toISOString().split("T")[0]);
  const [checkOut, setCheckOut] = useState(dayAfter.toISOString().split("T")[0]);
  const [guests, setGuests] = useState(2);
  const [roomId, setRoomId] = useState(rooms[0]?.id || 1);

  const handleSearch = () => {
    onQuickBook({
      checkIn,
      checkOut,
      guests,
      roomId: Number(roomId),
    });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-between text-white overflow-hidden border-b border-zinc-900">
      {/* Luxury high-resolution background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/60" />

      {/* Hero Welcome Text */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 flex-grow flex flex-col justify-center pt-24 pb-16">
        <span className="font-mono text-amber-500 tracking-[0.2em] text-xs uppercase mb-4 block">
          ★★★★★ DISCOVER THE PINNACLE OF LUXURY
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-light leading-[1.05] tracking-tight mb-6">
          Welcome To <br />
          <span className="italic text-amber-400 font-serif font-light">Tsedy Hotel</span>
        </h1>

        <p className="text-zinc-300 text-sm md:text-base max-w-md font-light leading-relaxed mb-10">
          Experience luxury and comfort like never before. The perfect place for relaxation, premium amenities, dynamic SQL transactions, and unforgettable memories.
        </p>

        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => {
              const element = document.getElementById("rooms");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-mono font-bold tracking-widest uppercase rounded shadow-lg shadow-amber-500/10 transition-all cursor-pointer"
          >
            BOOK A ROOM
          </button>

          <button 
            onClick={() => alert("Virtual Video Tour: Standard, Deluxe, and Presidential Suite walkthrough. Guided via full-stack media rendering.")}
            className="px-8 py-3.5 bg-neutral-950/80 hover:bg-neutral-900 text-white text-xs font-mono tracking-widest uppercase border border-zinc-800 rounded flex items-center justify-center gap-2 transition-all cursor-pointer hover:border-amber-500/40"
          >
            <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
              <Play size={10} className="text-amber-400 fill-amber-400" />
            </div>
            WATCH VIDEO
          </button>
        </div>
      </div>

      {/* Floating Check-Availability Form Section - Matches visual in your user prompt screenshot */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pb-8">
        <div className="bg-neutral-900/90 border border-zinc-800 p-6 rounded-lg shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          {/* Check In */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <Calendar size={13} className="text-amber-500" />
              Check In
            </label>
            <input 
              type="date" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Check Out */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <Calendar size={13} className="text-amber-500" />
              Check Out
            </label>
            <input 
              type="date" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <Users size={13} className="text-amber-500" />
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="3">3 Adults</option>
              <option value="4">4 Adults</option>
            </select>
          </div>

          {/* Select Room */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <Home size={13} className="text-amber-500" />
              Room Type
            </label>
            <select
              value={roomId}
              onChange={(e) => setRoomId(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>{room.name} - ${room.price}</option>
              ))}
            </select>
          </div>

          {/* Action Trigger */}
          <div>
            <button
              onClick={handleSearch}
              className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-mono font-bold tracking-widest uppercase h-9.5 rounded shadow transition-all cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
