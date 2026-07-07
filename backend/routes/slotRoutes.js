router.post("/lock", async (req, res) => {
  const { date, time } = req.body;

  try {
    // 1. Check if already booked
    const booked = await Appointment.findOne({ where: { date, time } });

    if (booked) {
      return res.status(409).json({ error: "Already booked" });
    }

    // 2. Check if locked and not expired
    const existingLock = await SlotLock.findOne({
      where: { date, time },
    });

    if (existingLock && existingLock.expiresAt > new Date()) {
      return res.status(409).json({ error: "Slot temporarily locked" });
    }

    // 3. Create new lock
    const lock = await SlotLock.create({
      date,
      time,
      lockId: crypto.randomUUID(),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      status: "held",
    });

    res.json(lock);
  } catch (err) {
    res.status(500).json({ error: "Lock failed" });
  }
});