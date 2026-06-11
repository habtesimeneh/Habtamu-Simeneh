import express from "express";
import { RoomController } from "../controllers/roomController";
import { BookingController } from "../controllers/bookingController";
import { ReviewController } from "../controllers/reviewController";
import { MessageController } from "../controllers/messageController";

const router = express.Router();

// Hotel Rooms
router.get("/rooms", RoomController.getRooms);
router.get("/rooms/:id", RoomController.getRoomById);

// Bookings / Reservations
router.get("/bookings", BookingController.getBookings);
router.get("/bookings/stats", BookingController.getStats);
router.post("/bookings", BookingController.createBooking);
router.delete("/bookings/:id", BookingController.cancelBooking);

// Reviews / Guest Feedback
router.get("/reviews", ReviewController.getReviews);
router.post("/reviews", ReviewController.createReview);

// Contact messages
router.get("/messages", MessageController.getMessages);
router.post("/messages", MessageController.submitMessage);
router.delete("/messages/:id", MessageController.deleteMessage);

export default router;
