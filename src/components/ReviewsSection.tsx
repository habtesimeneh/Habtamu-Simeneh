import React, { useState } from "react";
import { Review } from "../types";
import { Quote, MessageSquarePlus, Star, ChevronRight, Check } from "lucide-react";

interface ReviewsSectionProps {
  reviews: Review[];
  onSubmitReview: (name: string, rating: number, comment: string) => Promise<boolean>;
}

export default function ReviewsSection({ reviews, onSubmitReview }: ReviewsSectionProps) {
  const [guestName, setGuestName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !comment) return;

    setIsSubmitting(true);
    const success = await onSubmitReview(guestName, rating, comment);
    setIsSubmitting(false);

    if (success) {
      setGuestName("");
      setRating(5);
      setComment("");
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
    }
  };

  return (
    <section id="reviews" className="bg-zinc-950 py-24 px-6 md:px-12 lg:px-24 border-b border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Testimonials stream */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="font-mono text-xs text-amber-500 tracking-[0.2em] uppercase block mb-2">
              REAL GUEST TESTIMONIALS
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white">
              Sincere <span className="italic text-amber-400 font-serif font-light">Experiences</span>
            </h2>
            <div className="w-16 h-[1px] bg-amber-500/60 mt-4" />
          </div>

          <div className="space-y-6 max-h-[550px] overflow-y-auto pr-3 custom-scrollbar">
            {reviews.length === 0 ? (
              <div className="text-center py-12 border border-zinc-900 rounded bg-zinc-950">
                <p className="text-xs font-mono text-zinc-500">No reviews published yet. Be the first to tell us about your stay!</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div 
                  key={rev.id}
                  className="bg-neutral-900/40 border border-zinc-900 hover:border-zinc-800 p-6 rounded transition-colors group relative"
                >
                  <Quote size={24} className="text-amber-500/10 absolute top-4 right-4 pointer-events-none group-hover:text-amber-500/20 transition-colors" />
                  
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                        {rev.guest_name}
                      </h4>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                        Verified SQL Record Registry
                      </p>
                    </div>

                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={11} 
                          className={`${
                            i < rev.rating 
                              ? "text-amber-500 fill-amber-500" 
                              : "text-zinc-700"
                          }`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 font-light leading-relaxed italic pr-4">
                    &quot;{rev.comment}&quot;
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Add Form */}
        <div className="lg:col-span-5">
          <div className="bg-neutral-900/60 border border-zinc-900 rounded-lg p-6 md:p-8 relative overflow-hidden">
            <h3 className="text-sm font-mono font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-zinc-800/80 flex items-center gap-2">
              <MessageSquarePlus size={16} className="text-amber-500" />
              Emanate Review
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Guest Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-neutral-400 uppercase">Guest Name</label>
                <input 
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Yonas Abraham"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              {/* Star Slider selection */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
                  <span className="uppercase">RATING</span>
                  <span className="text-amber-500 font-bold flex items-center gap-1">
                    {rating} <Star size={11} className="fill-amber-500 stroke-amber-500 inline" />
                  </span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRating(val)}
                      className={`flex-1 py-1.5 border rounded text-xs transition-colors font-mono cursor-pointer ${
                        rating === val 
                          ? "bg-amber-500 border-amber-500 text-neutral-950 font-bold" 
                          : "bg-zinc-950 border-zinc-800 text-neutral-400 hover:border-amber-500/40"
                      }`}
                    >
                      {val}★
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment Body */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-neutral-400 uppercase">Feedback Comment</label>
                <textarea 
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Express your stay experiences, feedback, comments..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded px-3 py-2 text-xs text-white resize-none"
                />
              </div>

              {status === "success" && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-900 rounded text-xs text-emerald-300 font-mono flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  Review dynamic record written to SQLite. Thank you!
                </div>
              )}

              {status === "error" && (
                <div className="p-3 bg-red-950/20 border border-red-900 rounded text-xs text-red-300 font-mono">
                  Failed to write SQL review insertion.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-neutral-950 font-mono font-bold tracking-widest text-xs uppercase rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent inline-block rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Submit Review Record</span>
                    <ChevronRight size={14} />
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
