const express = require("express");
const router = express.Router();
const paypal = require("@paypal/checkout-server-sdk");

/**
 * -----------------------------
 * PAYPAL ENV (SAFE INIT)
 * -----------------------------
 */
function getPayPalClient() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Missing PayPal credentials in .env");
  }

  const environment = new paypal.core.SandboxEnvironment(
    clientId,
    clientSecret
  );

  return new paypal.core.PayPalHttpClient(environment);
}

/**
 * -----------------------------
 * CREATE ORDER
 * -----------------------------
 */
router.post("/create-order", async (req, res) => {
  try {
    const cart = Array.isArray(req.body.cart) ? req.body.cart : [];

    if (cart.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const total = cart.reduce((sum, item) => {
      const price = Number(item.price || 0);
      const qty = Number(item.qty || 1);
      return sum + price * qty;
    }, 0);

    if (total <= 0) {
      return res.status(400).json({ error: "Invalid cart total" });
    }

    const client = getPayPalClient();

    const request = new paypal.orders.OrdersCreateRequest();

    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: total.toFixed(2),
          },
        },
      ],
    });

    const order = await client.execute(request);

    return res.json({
      orderID: order.result.id,
    });
  } catch (err) {
    console.error("PAYPAL CREATE ERROR:", err.message);
    return res.status(500).json({
      error: "PayPal create-order failed",
      details: err.message,
    });
  }
});

/**
 * -----------------------------
 * CAPTURE ORDER
 * -----------------------------
 */
router.post("/capture-order", async (req, res) => {
  try {
    const { orderID } = req.body;

    if (!orderID) {
      return res.status(400).json({ error: "Missing orderID" });
    }

    const client = getPayPalClient();

    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});

    const capture = await client.execute(request);

    const result = capture.result;

    if (result.status !== "COMPLETED") {
      return res.status(400).json({
        error: "Payment not completed",
        status: result.status,
      });
    }

    return res.json({
      success: true,
      orderID,
      capture: result,
    });
  } catch (err) {
    console.error("PAYPAL CAPTURE ERROR:", err.message);

    return res.status(500).json({
      error: "PayPal capture failed",
      details: err.message,
    });
  }
});

module.exports = router;
