const router = require("express").Router();
const { db } = require("../firebaseAdmin");

/**
 * GET USER DASHBOARD
 */
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const labsSnap = await db
      .collection("labs")
      .where("uid", "==", userId)
      .get();

    const labs = labsSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const orderSnap = await db
      .collection("orders")
      .where("uid", "==", userId)
      .get();

    const orders = orderSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      labs,
      orders,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard" });
  }
});

/**
 * GET DASHBOARD BY ZIPCODE
 */
router.get("/zipcode/:zipcode", async (req, res) => {
  try {
    const { zipcode } = req.params;

    const usersSnap = await db
      .collection("users")
      .where("zipcode", "==", zipcode)
      .get();

    const users = usersSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const userIds = users.map((u) => u.id);

    const safeUserIds =
      userIds.length > 10 ? userIds.slice(0, 10) : userIds;

    if (safeUserIds.length === 0) {
      return res.json({
        users: [],
        labs: [],
      });
    }

    const labsSnap = await db
      .collection("labs")
      .where("uid", "in", safeUserIds)
      .get();

    const labs = labsSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      users,
      labs,
    });

  } catch (err) {
    console.error("ZIP dashboard error:", err);
    res.status(500).json({ error: "Failed to fetch by ZIP" });
  }
});

module.exports = router;