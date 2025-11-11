import sql from "../configs/db.js";

export const addEventGuests = async (req, res) => {
  const { event_id, guest_emails, preferred_guests, topmost_guests } = req.body;
  
  try {
    // Neon returns the rows directly, not result.rows
     const rows = await sql`
      INSERT INTO event_guests (event_id, guest_emails, preferred_guests, topmost_guests)
      VALUES (${event_id}, ${guest_emails || []}, ${preferred_guests || []}, ${topmost_guests || []})
      RETURNING *
    `;
    
    if (!rows || rows.length === 0) {
      return res.status(500).json({ error: "Insert failed - no rows returned" });
    }
    
    res.status(201).json({
      status: "success",
      message: "Event guests added successfully",
      data: rows[0],
    });
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({
      status: "error",
      message: "Failed to add event guests",
      error: err.message,
    });
  }
};



export const getEventGuests = async (req, res) => {
  try {
    const { event_id } = req.params;

    const result = await sql`
      SELECT guest_emails FROM event_guests WHERE event_id = ${event_id};
    `;

    if (result.length === 0) {
      return res.status(404).json({ message: "No guests found for this event." });
    }

    const guestEmails = result.flatMap(row => row.guest_emails);
    res.status(200).json(guestEmails);

  } catch (err) {
    console.error("Error fetching event guests:", err);
    res.status(500).json({ error: err.message });
  }
};