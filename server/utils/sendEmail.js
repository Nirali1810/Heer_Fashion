// server/utils/sendEmail.js
const nodemailer = require("nodemailer");

async function createTransporter() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // if no SMTP configured, use test account for development (logs preview URL)
  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
}

module.exports = async function sendEmail({ to, subject, html }) {
  const transporter = await createTransporter();
  const info = await transporter.sendMail({
    from: `"Fashify" <no-reply@fashify.local>`,
    to,
    subject,
    html,
  });

  // if using ethereal, log preview URL to console
  if (nodemailer.getTestMessageUrl(info)) {
    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
  }
  return info;
};
