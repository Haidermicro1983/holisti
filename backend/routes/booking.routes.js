import express from "express";
import { createCalendarEvent } from "../utils/createCalendarEvent.js";
import { sendEmail } from "../services/emailService.js";

const router = express.Router();

router.post("/book", async (req, res) => {
  try {
    const { userEmail, lab, date, time } = req.body;

    // 1. Calendar
    await createCalendarEvent({
      userEmail,
      labName: lab.name,
      date,
      time,
    });

    // 2. Email confirmation (IMPORTANT NEW FEATURE)
    await sendEmail({
      to: userEmail,
      subject: "Appointment Confirmed - Holisti",
      html: `
        <h2>Appointment Confirmed</h2>
        <p><b>Lab:</b> ${lab.name}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Time:</b> ${time}</p>
      `,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Booking failed" });
  }
});

export default router;