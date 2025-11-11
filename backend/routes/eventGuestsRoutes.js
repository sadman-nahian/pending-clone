import express from 'express';
import { addEventGuests, getEventGuests } from '../controllers/eventGuestsControllers.js';


const router = express.Router();

// Add new event with guests
router.post('/add-guests', addEventGuests);
// Get guests of a specific event
router.get('/get-guests/:event_id', getEventGuests);

export default router;
