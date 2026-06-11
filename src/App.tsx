import { useEffect, useState } from "react";
import { ArrowUp, Star } from "lucide-react";
import Navbar from "./components/Navbar";
import HotelHero from "./components/HotelHero";
import AboutSection from "./components/AboutSection";
import RoomsSection from "./components/RoomsSection";
import RestaurantSection from "./components/RestaurantSection";
import ReviewsSection from "./components/ReviewsSection";
import AdminDashboard from "./components/AdminDashboard";
import BookingModal from "./components/BookingModal";
import { Room, Booking, Review, ContactMessage, HotelStats } from "./types";

export default function App() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState<HotelStats>({ total_bookings: 0, total_revenue: 0, active_guests: 0 });
  
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronize on mount
  useEffect(() => {
    fetchHotelData();
    
    // Register visual scroll indicators
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ["home", "about", "rooms", "restaurant", "reviews", "admin"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fetchHotelData = async () => {
    try {
      const [roomsRes, bookingsRes, reviewsRes, messagesRes, statsRes] = await Promise.all([
        fetch("/api/rooms"),
        fetch("/api/bookings"),
        fetch("/api/reviews"),
        fetch("/api/messages"),
        fetch("/api/bookings/stats"),
      ]);

      if (roomsRes.ok) setRooms(await roomsRes.ok ? await roomsRes.json() : []);
      if (bookingsRes.ok) setBookings(await bookingsRes.ok ? await bookingsRes.json() : []);
      if (reviewsRes.ok) setReviews(await reviewsRes.ok ? await reviewsRes.json() : []);
      if (messagesRes.ok) setMessages(await messagesRes.ok ? await messagesRes.json() : []);
      if (statsRes.ok) setStats(await statsRes.ok ? await statsRes.json() : { total_bookings: 0, total_revenue: 0, active_guests: 0 });
    } catch (err) {
      console.error("Failed to query backend SQL APIs:", err);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Add Booking Callback to database
  const handleAddNewBooking = async (bookingData: {
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    guests_count: number;
    room_id: number;
  }): Promise<boolean> => {
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      if (res.ok) {
        await fetchHotelData();
        return true;
      }
      return false;
    } catch (err) {
      console.error("Booking transactional error:", err);
      return false;
    }
  };

  // Quick Book Handler from Hero Bar
  const handleQuickBook = (params: { checkIn: string; checkOut: string; guests: number; roomId: number }) => {
    const matchedRoom = rooms.find((r) => r.id === params.roomId) || rooms[0];
    if (matchedRoom) {
      setSelectedRoom(matchedRoom);
      setIsBookingOpen(true);
    }
  };

  // Add Review Callback
  const handleAddNewReview = async (name: string, rating: number, comment: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guest_name: name, rating, comment }),
      });
      if (res.ok) {
        await fetchHotelData();
        return true;
      }
      return false;
    } catch (err) {
      console.error("Feedback transmission error:", err);
      return false;
    }
  };

  // Direct contact transmission
  const handleSendMessage = async (msg: { name: string; email: string; subject: string; message: string }): Promise<boolean> => {
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg),
      });
      if (res.ok) {
        await fetchHotelData();
        return true;
      }
      return false;
    } catch (err) {
      console.error("Contact transmit error:", err);
      return false;
    }
  };

  // Cancel Booking
  const handleCancelBooking = async (id: number) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchHotelData();
      }
    } catch (err) {
      console.error("Booking removal error:", err);
    }
  };

  // Resolve direct Message
  const handleResolveMessage = async (id: number) => {
    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchHotelData();
      }
    } catch (err) {
      console.error("Resolve message error:", err);
    }
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-zinc-100 selection:bg-amber-500 selection:text-neutral-950 font-sans leading-relaxed">
      
      {/* Dynamic Nav panel */}
      <Navbar 
        onScrollTo={scrollToSection} 
        onOpenBooking={() => {
          setSelectedRoom(rooms[0] || null);
          setIsBookingOpen(true);
        }}
        activeSection={activeSection}
      />

      <main>
        {/* Hero */}
        <HotelHero rooms={rooms} onQuickBook={handleQuickBook} />

        {/* About */}
        <AboutSection />

        {/* Suites Grid */}
        <RoomsSection 
          rooms={rooms} 
          onBookRoom={(room) => {
            setSelectedRoom(room);
            setIsBookingOpen(true);
          }} 
        />

        {/* Dining */}
        <RestaurantSection />

        {/* Reviews */}
        <ReviewsSection 
          reviews={reviews} 
          onSubmitReview={handleAddNewReview} 
        />

        {/* Admin Dashboard */}
        <AdminDashboard 
          stats={stats} 
          bookings={bookings} 
          messages={messages} 
          onCancelBooking={handleCancelBooking} 
          onResolveMessage={handleResolveMessage} 
          onRefresh={fetchHotelData}
          onSendMessage={handleSendMessage}
        />
      </main>

      {/* Footer Block */}
      <footer className="bg-neutral-950 border-t border-zinc-900 py-12 px-6 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-serif italic font-bold tracking-wide text-white">
              TSEDY <span className="text-amber-500 font-normal">HOTEL</span>
            </span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[8px] text-amber-500">★</span>
              ))}
            </div>
          </div>

          <p className="text-xs text-zinc-500 font-mono tracking-wider">
            &copy; 1026 TSEDY HOTEL HOLDINGS. STYLIZED WITH GOLD METRIC LOGS OVER LOCAL SQL CHANNELS.
          </p>

          <div className="text-[10px] font-mono text-zinc-500">
            LOCATED: 50M FROM CENTRAL RESIDENCY FOUNTAINS
          </div>
        </div>
      </footer>

      {/* Dynamic Booking overlay modal */}
      {isBookingOpen && selectedRoom && (
        <BookingModal 
          room={selectedRoom} 
          onClose={() => {
            setIsBookingOpen(false);
            setSelectedRoom(null);
          }} 
          onSubmitBooking={handleAddNewBooking}
        />
      )}

      {/* Floating Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 p-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full transition-all duration-300 shadow-lg shadow-amber-500/10 cursor-pointer hover:scale-115"
          title="Scroll back to crest"
        >
          <ArrowUp size={16} />
        </button>
      )}

    </div>
  );
}
