import express from "express";
import { createResponse, getAllResponses, getEventResponses, getHostResponses } from "../controllers/responseControllers.js";
import sql from "../configs/db.js"; // needed for vip_flag PUT

const router = express.Router();

router.post("/create", createResponse);
router.get("/all", getAllResponses);
router.get("/user/:host_id", getHostResponses);
router.get("/:event_id", getEventResponses);

// route to update VIP flag
router.put("/vip/:guest_email", async (req, res) => {
    const { guest_email } = req.params;
    const { vip_flag } = req.body;

    if (!guest_email || vip_flag === undefined) {
        return res.status(400).json({ success: false, message: "Missing guest_email or vip_flag" });
    }

    try {
        // update vip_flag in database
        const result = await sql`
            UPDATE responseTable
            SET vip_flag = ${vip_flag}
            WHERE guest_email = ${guest_email}
        `;

        // check if any rows were updated
        if (result.count === 0) {
            return res.status(404).json({ success: false, message: "Guest not found" });
        }

        res.json({ success: true, message: "VIP updated successfully" });
    } catch (err) {
        res.status(500).json({ success: false, message: "Database error", details: err.message });
    }
});

export default router;
