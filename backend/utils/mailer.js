import nodemailer from "nodemailer";

export const sendPurchaseEmail = async ({ email, name, items, total }) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const itemList = items
    .map((i) => `<li>${i.name} - $${i.price}</li>`)
    .join("");

  const html = `
    <div style="font-family: Arial">
      <h2>Holisti Purchase Confirmation</h2>

      <p>Hi ${name || "Patient"},</p>

      <p>Thank you for your purchase. Here is your order summary:</p>

      <ul>
        ${itemList}
      </ul>

      <h3>Total: $${total}</h3>

      <p>You will receive instructions for lab booking shortly.</p>

      <br/>
      <p>— Holisti Health Team</p>
    </div>
  `;

  await transporter.sendMail({
    from: "Holisti <no-reply@holisti.com>",
    to: email,
    subject: "Your Holisti Purchase Confirmation",
    html,
  });
};