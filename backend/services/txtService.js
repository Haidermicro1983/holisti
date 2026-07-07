import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

export const sendSMSReminder = async (phone, labName) => {
  await client.messages.create({
    body: `Reminder: Your lab appointment at ${labName} is coming up soon.`,
    from: process.env.TWILIO_PHONE,
    to: phone,
  });
};