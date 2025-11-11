import sql from "../configs/db.js";

export const createResponse = async (req, res) => {
  const {
    host_id,
    event_id,
    guest_name,
    guest_response,
    guest_email,
    vip_flag,
  } = req.body;

  try {
    // Checking=if this guest already submitted for this event
    const existing =
      await sql`SELECT * FROM responseTable WHERE guest_email = ${guest_email} AND event_id = ${event_id}`;

    if (existing.length > 0) {
      //  Update their existing response
      await sql`
        UPDATE responseTable
        SET guest_name = ${guest_name},
            guest_response = ${guest_response},
            vip_flag = ${vip_flag}
        WHERE guest_email = ${guest_email} AND event_id = ${event_id}
      `;
      return res.json({
        success: true,
        message: "Your response has been updated.",
      });
    } else {
      //  Insert new response
      await sql`
        INSERT INTO responseTable (host_id, event_id, guest_name, guest_response, guest_email, vip_flag)
        VALUES (${host_id}, ${event_id}, ${guest_name}, ${guest_response}, ${guest_email}, ${vip_flag})
      `;
      return res.json({
        success: true,
        message: "Your response has been added.",
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error", details: err.message });
  }
};

export const getAllResponses = async (req, res) => {
  try {
    const data = await sql`SELECT * FROM responseTable`;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: "Database error", details: err.message });
  }
};

export const getHostResponses = async (req, res) => {
  const { host_id } = req.params;
  try {
    const events =
      await sql`SELECT * FROM responseTable WHERE host_id = ${host_id}`;
    res.json({ success: true, events });
  } catch (err) {
    res.status(500).json({ error: "Database error", details: err.message });
  }
};

export const getEventResponses = async (req, res) => {
  const { event_id } = req.params;
  try {
    const data =
      await sql`SELECT * FROM responseTable WHERE event_id = ${event_id}`;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: "Database error", details: err.message });
  }
};
