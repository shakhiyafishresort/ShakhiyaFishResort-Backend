const { Resend } = require("resend");
require("dotenv").config();
const resend = new Resend(
  process.env.RESEND_API_KEY
);

const sendEmail = async ({
  to,
  subject,
  html,
}) => {
  try {

    const response =
      await resend.emails.send({

        from:
          "Shakhiya Fish Resort <onboarding@resend.dev>",

        to,

        subject,

        html,
      });

    return response;

  } catch (error) {

    console.log(error);

  }
};

module.exports = sendEmail;