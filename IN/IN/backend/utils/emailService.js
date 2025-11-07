const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send notification email
const sendNotificationEmail = async (to, subject, html) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('Email credentials not configured. EMAIL_USER or EMAIL_PASS is missing.');
      return { success: false, message: 'Email not configured. Please set EMAIL_USER and EMAIL_PASS in .env file' };
    }

    if (!process.env.EMAIL_HOST) {
      console.warn('EMAIL_HOST not configured. Using default smtp.gmail.com');
    }

    const transporter = createTransporter();
    
    // Verify connection (optional - might fail but email could still work)
    try {
      await transporter.verify();
      console.log('Email server connection verified');
    } catch (verifyError) {
      console.warn('Email server verification failed, but will attempt to send:', verifyError.message);
    }
    
    const mailOptions = {
      from: `"Schedulo" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    };

    console.log('Sending email to:', to);
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully. Message ID:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    console.error('Error details:', {
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode
    });
    return { success: false, error: error.message, details: error };
  }
};

// Send allocation notification to faculty
const sendAllocationEmail = async (faculty, allocation) => {
  const subject = 'New Invigilation Duty Assigned - Schedulo';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
        .duty-card { background: white; padding: 15px; margin: 15px 0; border-left: 4px solid #667eea; border-radius: 5px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📅 Schedulo - Invigilation Duty</h1>
        </div>
        <div class="content">
          <p>Dear ${faculty.name},</p>
          <p>You have been assigned a new invigilation duty:</p>
          <div class="duty-card">
            <h3>${allocation.exam.examName || allocation.exam.subject}</h3>
            <p><strong>Date:</strong> ${new Date(allocation.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${allocation.startTime} - ${allocation.endTime}</p>
            <p><strong>Block:</strong> ${allocation.campus || allocation.exam.campus || 'Not specified'}</p>
            <p><strong>Room:</strong> ${allocation.room}</p>
            <p><strong>Subject:</strong> ${allocation.exam.subject}</p>
          </div>
          <p>Please log in to your Schedulo account to view more details and manage your duties.</p>
        </div>
        <div class="footer">
          <p>This is an automated notification from Schedulo System.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendNotificationEmail(faculty.email, subject, html);
};

module.exports = { sendNotificationEmail, sendAllocationEmail };

