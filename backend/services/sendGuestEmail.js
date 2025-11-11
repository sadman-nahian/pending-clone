// using Twilio SendGrid's v3 Node.js Library
// https://github.com/sendgrid/sendgrid-nodejs
import sgMail from "../configs/sendgrid.js";

// make sure to cd backend or you wont load the api key and this wont work!!

/**
 * sendgrid uses this format
 * @param to - recipient emails (an array of emails), this version is set to batch send, but can be singular
 * @param from - verified sender email (mine for now, or we can create one for pending)
 * @param subject - email header
 * @param text - plain text fallback incase of no html support but optional
 * @param html - html used to style and structure the email
 *
 * our parameters @param link @param email (set to "to") @param usermessage @param eventname
 */

export async function sendGuestsEmail({
  to,
  from = "kamilakarshieva@gmail.com",
  subject = "You're Invited! RSVP with PenDing!",
  link = "https://theuselessweb.com",
  userName,
  eventName,
  message = null,
}) {
  try {
    const text = `
        Hello!

        ${userName || "Someone"} has invited you to 
        ${eventName ? `an event "${eventName}"` : "an event"} 
        on PenDing, the simplest way to RSVP and keep track of your plans.

        ${message ? `Message: ${message}\n\n` : ""}
        Click below to confirm your attendance:
        ${link}

        See you soon,
        The PenDing Team
    `;

    const html = `
      <div style="
        font-family: 'system-ui';
        background-color: #F5FAFF;
        padding: 30px;
        border-radius: 16px;
        max-width: 600px;
        margin: auto;
        border: 1px solid #e2e8f9;
      ">
          <h1 style="
            color: #215582;
            text-align: center;
            font-size: 28px;
            margin-bottom: 20px;
            letter-spacing: 0.5px;
          ">
            PenDing
          </h1>

          <p style="font-size: 16px; color: #334155; line-height: 1.8;">
            Hello!
          </p>

          <p style="font-size: 16px; color: #334155; line-height: 1.8;">
            ${userName || "Someone"} has invited you to 
            ${eventName ? `an event "<b>${eventName}</b>"` : "an event"} 
            on PenDing, the simplest way to RSVP and keep track of your plans.
          </p>

           ${
             message && message.trim()
               ? `
                    <p style="font-size: 16px; color: #77849F; line-height: 1.6; margin: 28px 28px 0px 28px">
                        "${message}"
                    </p>

                    <p style="font-size: 16px; color: #334155; text-align: center;">
                        - ${userName}
                    </p>
                `
               : ""
           }

          <div style="text-align: center; margin: 50px 0;">
            <a href="${link}" style="
                background-color: #3485CB;
                color: #ffffff;
                padding: 16px 32px;
                text-decoration: none;
                border-radius: 16px;
                font-size: 16px;
                font-weight: 600;
            ">
                RSVP Now
            </a>
          </div>

          <p style="font-size: 15px; color: #475569; line-height: 1.4;">
            See you soon,<br>The PenDing Team
          </p>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin-top: 24px;">

          <p style="font-size: 12px; color: #99AAC2; text-align: center; margin-top: 12px;">
            You received this email because you’re part of an event on PenDing.
          </p>
      </div>
    `;

    const msg = {
      to: to,
      from,
      subject,
      text,
      html,
    };

    const response = await sgMail.sendMultiple(msg);
    console.log(`sent to ${to}`, response);
  } catch (error) {
    console.error("failed", error);
  }
}
