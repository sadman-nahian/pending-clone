import express from "express";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  finalizeEvent,
  updateEventStatus,
} from "../controllers/eventControllers.js";
const router = express.Router();

router.get("/list", getAllEvents);
router.post("/list", createEvent);
router.delete("/:event_id", deleteEvent);

router.post("/finalize/:event_id", finalizeEvent);
router.patch("/status/:event_id", updateEventStatus);

export default router;
