import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";
dotenv.config();
// make sure to cd backend or you wont load the api key and this wont work!!
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export default sgMail;
