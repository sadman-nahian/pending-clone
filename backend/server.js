import express from "express";
import cors from "cors";
import "dotenv/config";
import eventRoutes from "./routes/eventRoutes.js";
import responseRoutes from "./routes/responseRoutes.js";
import { deleteEvent } from "./controllers/eventControllers.js";
import eventGuestsRoutes from './routes/eventGuestsRoutes.js'; 

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Welcome to express server"));

// ------------------- Event Routes -------------------
// Mounting /events for list GET/POST (matches old backend)
app.use("/events", eventRoutes);


app.delete("/event/:event_id", deleteEvent); // Added/fixed

// ------------------- Response Routes -------------------
// Mounting /event to match old frontend URLs exactly
// Old backend had: /event/create, /event/all, /event/:event_id, /event/user/:host_id
app.use("/event", responseRoutes); 
app.use('/event', eventGuestsRoutes);

// ------------------- Server -------------------
const port = process.env.PORT || 3305; // Added default port
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
