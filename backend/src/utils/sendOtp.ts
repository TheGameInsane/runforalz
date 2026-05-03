import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendMail = async (to: string, otp: number): Promise<boolean> => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: to,
      subject: "OTP Verification",
      html: `<div 
        style="font-family: sans-serif; padding: 20px; border-radius: 10px; background-color: #f8f8f8;">
        <h1 style="color: #333;">One Time Password (OTP)</h1>
        <p style="font-size: 18px;">Your OTP is: <strong 
          style="font-size: 24px; color: #0056b3; background: #e7f3ff; padding: 5px 10px; border-radius: 5px;">
          ${otp}
        </strong></p>
        <p style="color: #666; margin-top: 15px;">This OTP will expire in 5 minutes.</p>
        <p style="color: #999; margin-top: 10px;">If you did not request this, please ignore this email.</p>
        <p style="color: #999; margin-top: 20px;">Thank you!</p>
      </div>`,
    });
    console.log("Message Sent: ", info.messageId);
    return true;
  } catch (error) {
    console.log("Error: ", error);
    return false;
  }
};
