const axios = require("axios");

const base = "https://api-m.sandbox.paypal.com";

async function generateAccessToken() {
  try {
    const auth = Buffer.from(
      `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
    ).toString("base64");

    const response = await axios.post(
      `${base}/v1/oauth2/token`,
      "grant_type=client_credentials",
      {
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    return response.data.access_token;
  } catch (err) {
    console.error("PayPal Auth Error:", err.response?.data || err.message);
    throw new Error("Failed to generate PayPal access token");
  }
}

module.exports = { generateAccessToken };