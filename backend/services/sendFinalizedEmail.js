// using Twilio SendGrid's v3 Node.js Library
// https://github.com/sendgrid/sendgrid-nodejs
import sgMail from "../configs/sendgrid.js";

/**
 * sendgrid uses this format
 * @param to - recipient emails (an array of emails), this version is set to batch send, but can be singular
 * @param from - verified sender email (mine for now, or we can create one for pending)
 * @param subject - email header
 * @param text - plain text fallback incase of no html support but optional
 * @param html - html used to style and structure the email
 *
 * our parameters @param link (event link) @param email (set to "to") @param usermessage , @param eventname ,
 * NEW --> @param dateTime, (confirmed date/time)
 */

export async function sendFinalizedEmail({
  to,
  from = "kamilakarshieva@gmail.com",
  subject = "You're invited!",
  link = "https://theuselessweb.com",
  userName,
  eventName,
  dateTime, // new parameter for confirmed date/time
  message = null,
}) {
  try {
    const text = `
      Hello, 

      Great news, ${userName || "the host"} has confirmed a date for 
      ${eventName ? `the event "${eventName}"` : "your upcoming event"}!

      Date & Time: ${dateTime}

      ${message ? `Message from the host: ${message}\n\n` : ""}
      You can view more details or update your RSVP below:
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
          Hello,
        </p>

        <p style="font-size: 16px; color: #334155; line-height: 1.8;">
        Great news, ${userName || "the host"} has confirmed a date and time for 
          ${
            eventName
              ? `the event "<b>${eventName}</b>"`
              : "your upcoming event"
          }! You can view more details or update your RSVP below.
        </p>

        <p style="font-size: 16px; color: #215582; font-weight: 600; text-align: center; margin-top: 20px;">
          Date & Time: ${dateTime}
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
              View Event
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
      to,
      from,
      subject,
      text,
      html,
    };

    const response = await sgMail.sendMultiple(msg);
    console.log(`Confirmations sent to ${to}`, response);
  } catch (error) {
    console.error("Confirmations failed", error);
  }
}
