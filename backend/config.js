require("dotenv").config();

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`❌ Missing env: ${name}`);
  }
  return value;
}

module.exports = {
  PORT: process.env.PORT || 5000,
  PAYPAL_CLIENT_ID: requireEnv("PAYPAL_CLIENT_ID"),
  PAYPAL_CLIENT_SECRET: requireEnv("PAYPAL_CLIENT_SECRET"),
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
};