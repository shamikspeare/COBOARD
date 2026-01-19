import nodemailer from "nodemailer";

export const sendVerificationEmail = async(email, verificationCode) => {

    try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
      },
    });

    const mailOptions = {
      from: '"Coboard App" <coboard.site@gmail.com>',
      to: email,
      subject: 'Verify your Email',
      html: `<b>Your verification code is: ${verificationCode}</b>`,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email send failed:", error);
    throw new Error("Email could not be sent");
  }
};    

