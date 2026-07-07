exports.lockSlot = onCall(async (data, context) => {
  const { date, time } = data;

  const db = getFirestore();

  // check existing locks
  const snapshot = await db
    .collection("slotLocks")
    .where("date", "==", date)
    .where("time", "==", time)
    .get();

  const now = Date.now();

  let blocked = false;

  snapshot.forEach(doc => {
    const d = doc.data();
    if (d.expiresAt > now) blocked = true;
  });

  if (blocked) {
    throw new Error("Slot already locked");
  }

  const lockRef = await db.collection("slotLocks").add({
    date,
    time,
    uid: context.auth.uid,
    expiresAt: now + 15 * 60 * 1000,
  });

  return { lockId: lockRef.id };
});

exports.createOrder = onCall(async (data, context) => {
  const { panelId, lockId } = data;

  const db = getFirestore();

  const lock = await db.collection("slotLocks").doc(lockId).get();

  if (!lock.exists) {
    throw new Error("Invalid lock");
  }

  const panel = LAB_PANELS[panelId];

  const order = await paypalClient.createOrder({
    amount: panel.price,
    metadata: { lockId }
  });

  return { orderId: order.id };
});

exports.capturePayment = onCall(async (data, context) => {
  const { orderId } = data;

  const result = await paypalClient.capture(orderId);

  if (result.status !== "COMPLETED") {
    throw new Error("Payment failed");
  }

  const lockId = result.metadata.lockId;

  const db = getFirestore();

  const lock = await db.collection("slotLocks").doc(lockId).get();

  if (!lock.exists) {
    throw new Error("Expired slot");
  }

  const l = lock.data();

  // create appointment
  await db.collection("appointments").add({
    uid: l.uid,
    date: l.date,
    time: l.time,
    status: "confirmed",
    paymentId: orderId
  });

  // delete lock
  await db.collection("slotLocks").doc(lockId).delete();

  return { success: true };
});


