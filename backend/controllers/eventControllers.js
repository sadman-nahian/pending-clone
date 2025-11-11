import sql from "../configs/db.js";
import { sendGuestsEmail } from "../services/sendGuestEmail.js";
import { sendFinalizedEmail } from "../services/sendFinalizedEmail.js";
const FRONTEND_URL = process.env.FRONTEND_URL;

export const getAllEvents = async (req, res) => {
  try {
    const events = await sql`SELECT * FROM events`;
    res.json({ success: true, data: events });
  } catch (err) {
    res.status(500).json({ error: "Database error", details: err.message });
  }
};

export const createEvent = async (req, res) => {
  const {
    host_id,
    event_id,
    event_name,
    event_times,
    event_location,
    host_name,
    guest_emails,
    userMessage,
  } = req.body;
  try {
    await sql`
      INSERT INTO events (host_id, event_id, event_name, event_times, event_location)
      VALUES (${host_id}, ${event_id}, ${event_name}, ${event_times}, ${event_location})
    `;

    if (guest_emails && guest_emails.length > 0) {
      await sendGuestsEmail({
        to: guest_emails,
        link: `${FRONTEND_URL}/${host_id}/${event_id}`, 
        userName: host_name,
        eventName: event_name,
        message: userMessage,
      });
    }
    res.json({
      success: true,
      message: "Event created and invitations successfully",
    });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Database or email send error", details: err.message });
  }
};

export const deleteEvent = async (req, res) => {
  const { event_id } = req.params;
  try {
    await sql.transaction(() => [
      sql`DELETE FROM responseTable WHERE event_id = ${event_id}`,
      sql`DELETE FROM events WHERE event_id = ${event_id}`,
      sql`DELETE FROM event_guests WHERE event_id = ${event_id}`,
    ]);
    res.json({
      success: true,
      message: "Event and responses deleted successfully",
    });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to delete event", details: err.message });
  }
};

export const finalizeEvent = async (req, res) => {
  const { event_id } = req.params;
  const { host_id, event_name, host_name, userMessage, dateTime } = req.body;

  try {
    // update event status to new date + time
    await sql`
      UPDATE events
      SET event_status = ${dateTime}
      WHERE event_id = ${event_id}
    `;

    // fetch guest emails (same structure as getEventGuests in eventGuestControllers.js)
    const result =
      await sql`SELECT guest_emails FROM event_guests WHERE event_id = ${event_id};`;

    if (result.length === 0) {
      return res
        .status(404)
        .json({ message: "No guests found for this event." });
    }

    const guestEmails = result.flatMap((row) => row.guest_emails);
    console.log(guestEmails);

    if (guestEmails.length > 0) {
      await sendFinalizedEmail({
        to: guestEmails,
        link: `${FRONTEND_URL}/${host_id}/${event_id}`,
        userName: host_name,
        eventName: event_name,
        dateTime: dateTime,
        message: userMessage,
      });
    }

    console.log(`Confirmations sent to ${guestEmails} and staus updated`);
    return res.status(200).json({ success: true, sentTo: guestEmails });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Failed update or confirmation email send",
      details: err.message,
    });
  }
};

export const updateEventStatus = async (req, res) => {
  const { event_id } = req.params;
  const { status } = req.body;

  const input =
    status === null || status === "null" || status === "" ? null : status;

  try {
    const result = await sql`
      UPDATE events
      SET event_status = ${input}
      WHERE event_id = ${event_id}
    `;

    console.log(`Status updated to ${input ?? "NULL"}`);
    return res.status(200).json({
      success: true,
      message: `Event ${event_id} status updated to ${input ?? "NULL"}`,
    });
  } catch (err) {
    console.error("Fail updating event status ", err);
    return res.status(500).json({
      error: "Failed to update event status",
      details: err.message,
    });
  }
};
