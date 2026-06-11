import React, { useState, useEffect } from "react";
import { X, Calendar, User, Mail, DollarSign, Users, CheckCircle } from "lucide-react";
import { Room } from "../types";

interface BookingModalProps {
  room: Room | null;
  onClose: () => void;
  onSubmitBooking: (bookingData: {
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    guests_count: number;
    room_id: number;
  }) => Promise<boolean>;
}

export default function BookingModal({ room, onClose, onSubmitBooking }: BookingModalProps) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [checkIn, setCheckIn] = useState(tomorrow.toISOString().split("T")[0]);
  const [checkOut, setCheckOut] = useState(dayAfter.toISOString().split("T")[0]);
  const [guestsCount, setGuestsCount] = useState(2);
  const [daysCount, setDaysCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  // Recalculate stay length of days
  useEffect(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysCount(diffDays || 1);
    } else {
      setDaysCount(1);
    }
  }, [checkIn, checkOut]);

  if (!room) return null;

  const totalPrice = room.price * daysCount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !checkIn || !checkOut) return;

    setIsSubmitting(true);
    const success = await onSubmitBooking({
      guest_name: guestName,
      guest_email: guestEmail,
      check_in: checkIn,
      check_out: checkOut,
      guests_count: guestsCount,
      room_id: room.id,
    });

    setIsSubmitting(false);
    if (success) {
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        onClose();
      }, 3000);
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-zinc-800 w-full max-w-lg rounded-lg shadow-2xl relative overflow-hidden flex flex-col">
        {/* Border Accent Line */}
        <div className="h-1 bg-gradient-to-r from-amber-600 to-amber-400" />

        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/60">
          <div>
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block">
              RESERVATION PIPELINE // {room.category}
            </span>
            <h3 className="text-lg font-serif text-white mt-1">Book {room.name}</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Success Splash */}
        {status === "success" ? (
          <div className="p-12 text-center flex flex-col items-center gap-4 bg-zinc-900 flex-grow">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center">
              <CheckCircle size={32} className="text-emerald-400" />
            </div>
            <h4 className="text-xl font-serif text-white">Reservation Confirmed!</h4>
            <p className="text-xs text-neutral-400 font-mono tracking-wider">
              SQL TRANSACTIONS DISPATCHED RESPONSIBLY IN DATABASE PORTFOLIO.
            </p>
            <div className="p-4 bg-zinc-950 rounded border border-zinc-900 text-left text-xs max-w-sm w-full font-mono space-y-1.5 text-zinc-400">
              <div><span className="text-neutral-500">Suite Reserved:</span> {room.name}</div>
              <div><span className="text-neutral-500">Duration:</span> {daysCount} Days ({checkIn} to {checkOut})</div>
              <div><span className="text-neutral-500">Calculated Charge:</span> ${totalPrice} USD</div>
              <div><span className="text-neutral-500">System State:</span> Committed Table bookings</div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                  <User size={12} className="text-amber-500" />
                  Full Name
                </label>
                <input 
                  type="text" 
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Martha Hailu"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                  <Mail size={12} className="text-amber-500" />
                  Email Address
                </label>
                <input 
                  type="email" 
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="martha@sample.com"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Check In */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                  <Calendar size={12} className="text-amber-500" />
                  Check In
                </label>
                <input 
                  type="date" 
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              {/* Check Out */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                  <Calendar size={12} className="text-amber-500" />
                  Check Out
                </label>
                <input 
                  type="date" 
                  required
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Guest Count */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                <Users size={12} className="text-amber-500" />
                Guests Allocation
              </label>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white cursor-pointer"
              >
                {[...Array(room.capacity)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} {i + 1 > 1 ? "Guests" : "Guest"} (Max {room.capacity})
                  </option>
                ))}
              </select>
            </div>

            {/* Calculations Panel */}
            <div className="p-4 bg-zinc-950 rounded border border-zinc-800/60 space-y-3">
              <div className="flex justify-between text-xs font-mono text-zinc-400">
                <span>Room tariff:</span>
                <span>${room.price} USD / Night</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-zinc-400 border-b border-zinc-900 pb-2">
                <span>Total stay count:</span>
                <span>{daysCount} Days</span>
              </div>
              
              <div className="flex justify-between items-center text-xs font-mono font-bold text-white pt-1">
                <span className="flex items-center gap-1">
                  <DollarSign size={13} className="text-amber-500" />
                  TOTAL CALCULATED PRICE
                </span>
                <span className="text-amber-400 text-base">${totalPrice}</span>
              </div>
            </div>

            {status === "error" && (
              <div className="p-3 bg-red-950/20 border border-red-950 rounded text-xs text-red-300 font-mono">
                Error writing SQL transaction. Please verify database connection logs.
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 bg-neutral-950 border border-zinc-800 text-zinc-400 rounded text-xs font-mono tracking-widest uppercase hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-mono tracking-widest text-xs font-bold uppercase rounded shadow-lg shadow-amber-500/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Confirm Booking"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
