const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendReceiptEmail({
  email,
  name,
  items,
  total,
}) {
  const itemList = items
    .map(
      (item) =>
        `${item.name} x${item.qty} - $${item.price}`
    )
    .join("<br/>");

  await transporter.sendMail({
    from: `"Holisti" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Holisti Purchase Receipt",
    html: `
      <h2>Thank you for your order ${name || ""}</h2>

      <p>Your order has been successfully processed.</p>

      <h3>Purchased Tests</h3>

      ${itemList}

      <hr />

      <h3>Total: $${total}</h3>

      <p>
        Next step:
        Schedule your lab appointment.
      </p>

      <a href="http://localhost:3000/labs-near-me">
        Book Lab Appointment
      </a>
    `,
  });
}

module.exports = {
  sendReceiptEmail,
};