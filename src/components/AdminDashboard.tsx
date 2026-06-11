import React, { useState } from "react";
import { Booking, ContactMessage, HotelStats } from "../types";
import { Database, Inbox, Trash2, Check, RefreshCw, BarChart2, Mail, Send, CheckCircle2 } from "lucide-react";

interface AdminDashboardProps {
  stats: HotelStats;
  bookings: Booking[];
  messages: ContactMessage[];
  onCancelBooking: (id: number) => void;
  onResolveMessage: (id: number) => void;
  onRefresh: () => void;
  onSendMessage: (msg: { name: string; email: string; subject: string; message: string }) => Promise<boolean>;
}

export default function AdminDashboard({
  stats,
  bookings,
  messages,
  onCancelBooking,
  onResolveMessage,
  onRefresh,
  onSendMessage,
}: AdminDashboardProps) {

  const [activeTab, setActiveTab] = useState<"bookings" | "messages">("bookings");
  
  // Contact state
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cSubject, setCSubject] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [cSending, setCSending] = useState(false);
  const [cStatus, setCStatus] = useState<"idle" | "success" | "error">("idle");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName || !cEmail || !cSubject || !cMessage) return;

    setCSending(true);
    const success = await onSendMessage({ name: cName, email: cEmail, subject: cSubject, message: cMessage });
    setCSending(false);

    if (success) {
      setCName("");
      setCEmail("");
      setCSubject("");
      setCMessage("");
      setCStatus("success");
      setTimeout(() => setCStatus("idle"), 3000);
    } else {
      setCStatus("error");
    }
  };

  const metricWidgets = [
    { label: "Gross Bookings", val: stats.total_bookings, desc: "Reserved rooms count" },
    { label: "Accumulated Revenue", val: `$${stats.total_revenue}`, desc: "Yielded finance values" },
    { label: "Active Guests", val: stats.active_guests, desc: "Total guests allocated" },
    { label: "Inbox Messages", val: messages.length, desc: "Pending concierge logs" },
  ];

  return (
    <section id="admin" className="bg-zinc-950 py-24 px-6 md:px-12 lg:px-24 border-b border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Block and Telemetry Widgets */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-zinc-900">
          <div>
            <span className="font-mono text-xs text-amber-500 tracking-[0.2em] uppercase block mb-2">
              ADMIN CONTROL PANEL
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white">
              Concierge <span className="italic text-amber-400 font-serif font-light">Management & Messaging</span>
            </h2>
          </div>

          <button 
            onClick={onRefresh}
            className="flex items-center gap-2 px-4 py-2 border border-zinc-800 rounded bg-zinc-900 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw size={13} />
            REFRESH SQL METRICS
          </button>
        </div>

        {/* Dynamic Aggregates Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metricWidgets.map((w, idx) => (
            <div key={idx} className="bg-neutral-900/40 border border-zinc-900 p-5 rounded relative group overflow-hidden">
              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">{w.label}</div>
              <div className="text-2xl md:text-3xl font-serif text-white mt-1 group-hover:text-amber-400 transition-colors">
                {w.val}
              </div>
              <div className="text-[9px] font-mono text-zinc-600 mt-1.5">{w.desc}</div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-amber-500/5 rotate-45 group-hover:bg-amber-500/10 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Split Grid: Left is Table Manager, Right is Direct Contact Form */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Block: Tabbed Bookings and Messages Database view - takes 8 cols */}
          <div className="xl:col-span-8 bg-neutral-900/40 border border-zinc-900 p-6 rounded-lg flex flex-col justify-between min-h-[500px]">
            
            <div className="space-y-6">
              {/* Tab Selector */}
              <div className="flex justify-between items-center pb-4 border-b border-zinc-900">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveTab("bookings")}
                    className={`text-xs font-mono uppercase tracking-wider pb-1 transition-all cursor-pointer ${
                      activeTab === 'bookings' ? 'text-amber-500 border-b-2 border-amber-500 font-bold' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    SQL Bookings ({bookings.length})
                  </button>
                  <button 
                    onClick={() => setActiveTab("messages")}
                    className={`text-xs font-mono uppercase tracking-wider pb-1 transition-all cursor-pointer ${
                      activeTab === 'messages' ? 'text-amber-500 border-b-2 border-amber-500 font-bold' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    SQL Inquiries ({messages.length})
                  </button>
                </div>
                
                <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest hidden sm:inline">
                  LIVE DATABASE CONTROLLER
                </span>
              </div>

              {/* ACTIVE TAB: bookings list */}
              {activeTab === "bookings" ? (
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                  {bookings.length === 0 ? (
                    <div className="text-center py-16 text-zinc-500 text-xs font-mono">
                      No reservation entries discovered in our SQLite tables. Take custody of the BOOK NOW link to generate tests.
                    </div>
                  ) : (
                    bookings.map((booking) => (
                      <div 
                        key={booking.id}
                        className="bg-zinc-950 border border-zinc-900 p-4 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-zinc-800 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">{booking.guest_name}</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-amber-500 rounded uppercase">
                              {booking.room_name}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-zinc-500 space-x-3">
                            <span>Email: {booking.guest_email}</span>
                            <span>Stay: {booking.check_in} / {booking.check_out}</span>
                            <span>Guests: {booking.guests_count}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t border-zinc-900 pt-2 sm:pt-0 sm:border-0">
                          <span className="text-sm font-mono font-bold text-amber-400">
                            ${booking.total_price}
                          </span>
                          
                          <button
                            onClick={() => booking.id && onCancelBooking(booking.id)}
                            className="p-1 px-2 border border-red-900/40 bg-red-950/20 text-red-400 hover:bg-red-500 hover:text-white rounded text-[10px] font-mono tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Trash2 size={11} />
                            CANCEL SQL
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                /* ACTIVE TAB: messages list */
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                  {messages.length === 0 ? (
                    <div className="text-center py-16 text-zinc-500 text-xs font-mono">
                      Inbox is empty. Submit the Concierge message panel on the right side to append inquiries.
                    </div>
                  ) : (
                    messages.map((m) => (
                      <div 
                        key={m.id}
                        className="bg-zinc-950 border border-zinc-900 p-4 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-zinc-800 transition-colors"
                      >
                        <div className="space-y-1.5 flex-grow">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">{m.name}</span>
                            <span className="text-[9px] font-mono text-zinc-500">[{m.email}]</span>
                          </div>
                          <p className="text-[10px] font-mono text-amber-500/80 font-medium">Sub: {m.subject}</p>
                          <p className="text-xs text-zinc-400 font-light leading-relaxed italic">&quot;{m.message}&quot;</p>
                        </div>

                        <div className="shrink-0 pt-2 sm:pt-0">
                          <button
                            onClick={() => m.id && onResolveMessage(m.id)}
                            className="p-1 px-2 border border-emerald-900/40 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded text-[10px] font-mono tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Check size={11} />
                            RESOLVED
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

            </div>

            <div className="text-[10px] font-mono text-zinc-600 mt-6 pt-4 border-t border-zinc-900/60 leading-relaxed">
              ⚡ Direct database mutation active. Cancel actions execute row-deletions cleanly in transaction chains matching standard MVC requirements.
            </div>

          </div>

          {/* Right Block: Direct Contact Form - takes 4 cols */}
          <div className="xl:col-span-4 bg-neutral-900/60 border border-zinc-900 p-6 rounded-lg">
            <h3 className="text-sm font-mono font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-zinc-800 flex items-center gap-2">
              <Mail size={16} className="text-amber-500" />
              Direct Concierge inquiry
            </h3>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-zinc-400 uppercase">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="Martha Hailu"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-zinc-400 uppercase">Email</label>
                <input 
                  type="email" 
                  required
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                  placeholder="martha@sample.com"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-zinc-400 uppercase">Subject Topic</label>
                <input 
                  type="text" 
                  required
                  value={cSubject}
                  onChange={(e) => setCSubject(e.target.value)}
                  placeholder="Quote recommendation request"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-zinc-400 uppercase">Message Body</label>
                <textarea 
                  required
                  rows={4}
                  value={cMessage}
                  onChange={(e) => setCMessage(e.target.value)}
                  placeholder="Specify suite numbers, dining allocations..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white resize-none"
                />
              </div>

              {cStatus === "success" && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-900 rounded text-xs text-emerald-300 font-mono flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  Your message has been appended into SQLite inquiry tables!
                </div>
              )}

              {cStatus === "error" && (
                <div className="p-3 bg-red-950/20 border border-red-900 rounded text-xs text-red-300 font-mono">
                  Failed to insert message to SQL tables.
                </div>
              )}

              <button
                type="submit"
                disabled={cSending}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-mono font-bold tracking-widest text-xs uppercase rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {cSending ? (
                  <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent inline-block rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={12} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
