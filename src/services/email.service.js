const nodemailer = require('nodemailer');

//for all email activity smtp protocol is used 
//to interact with smpt server we need to create a transporter object
//smpt is not open to communicate directly for that we required some crediential like cr-lient id, secret key
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Bank Transaction" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegisterationEmail(userEmail, name){
  const subject = "Welcome to bank transaction";
  const text = `Hello ${name},\n\nThank you for registering with our bank transaction service. We are excited to have you on board!\n\nBest regards,\nBank Transaction Team`;
  const html = `<p>Hello ${name},</p><p>Thank you for registering with our bank transaction service. We are excited to have you on board!</p><p>Best regards,<br>Bank Transaction Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendRegisterationEmail
}

//module.exports = transporter;