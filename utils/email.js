import nodemailer from "nodemailer";

export const sendOtpEmail = async (to, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "kishankumar20082000@gmail.com",       // your Gmail
        pass: "your-app-password",          // Gmail App Password
      },
    });

    await transporter.sendMail({
      from: "your-email@gmail.com",
      to,  // <- any email user enters
      subject: "Your OTP for Password Reset",
      html: `<p>Your OTP for password reset is: <b>${otp}</b></p>`,
    });

    console.log("OTP sent to", to);
  } catch (err) {
    console.error("Error sending OTP:", err);
  }
};
