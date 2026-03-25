const nodemailer = require('nodemailer');
const path = require('path');

// Configure email transporter (using Gmail as example)
// In production, use your own email service or SendGrid/Mailgun
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

// Test email configuration
transporter.verify((error, success) => {
  if (error) {
    console.log('Email service not fully configured (optional feature)');
  } else {
    console.log('Email service is ready to send messages');
  }
});

// Send shipment created email
async function sendShipmentConfirmation(shipment) {
  try {
    const mailOptions = {
      from: `"SWIFT Logistics" <${process.env.EMAIL_USER || 'noreply@swiftlogistics.com'}>`,
      to: shipment.sender_email || shipment.receiver_email,
      subject: `📦 Shipment Created - Tracking #${shipment.tracking_number}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0066ff 0%, #0052cc 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">✓ Shipment Created Successfully!</h1>
          </div>
          
          <div style="background: white; padding: 30px; border: 1px solid #f0f0f0; border-radius: 0 0 8px 8px;">
            <h2 style="color: #0066ff; margin-top: 0;">Shipment Details</h2>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; border-bottom: 1px solid #f0f0f0;">Tracking Number:</td>
                <td style="padding: 10px; color: #0066ff; font-weight: bold; border-bottom: 1px solid #f0f0f0;">${shipment.tracking_number}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; border-bottom: 1px solid #f0f0f0;">Status:</td>
                <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; text-transform: uppercase; color: #ff9500; font-weight: bold;">${shipment.status}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; border-bottom: 1px solid #f0f0f0;">From:</td>
                <td style="padding: 10px; border-bottom: 1px solid #f0f0f0;">${shipment.sender_name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; border-bottom: 1px solid #f0f0f0;">To:</td>
                <td style="padding: 10px; border-bottom: 1px solid #f0f0f0;">${shipment.receiver_name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; border-bottom: 1px solid #f0f0f0;">Delivery Days:</td>
                <td style="padding: 10px; border-bottom: 1px solid #f0f0f0;">${shipment.preferred_delivery_days} days</td>
              </tr>
            </table>
            
            <div style="background: #e8f4f8; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #0066ff;">
              <h3 style="margin-top: 0; color: #0066ff;">Track Your Shipment</h3>
              <p>You can track your package in real-time using the tracking number above at:</p>
              <a href="http://localhost:3000/tracking" style="display: inline-block; padding: 10px 20px; background: #0066ff; color: white; text-decoration: none; border-radius: 6px; margin: 10px 0;">Track Package</a>
            </div>
            
            <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 30px 0;">
            
            <h3 style="color: #333; margin-bottom: 10px;">📞 Support</h3>
            <p style="color: #666; margin: 5px 0;">Need help? Contact us anytime:</p>
            <p style="margin: 5px 0;">
              <strong>📞 Phone:</strong> +1 (555) 123-4567<br>
              <strong>📧 Email:</strong> support@swiftlogistics.com
            </p>
            
            <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 30px 0;">
            
            <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
              © 2024 SWIFT International Logistics. All rights reserved.<br>
              This is an automated email. Please do not reply directly to this email.
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${mailOptions.to}`);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

// Send shipment update email
async function sendShipmentUpdate(shipment, update) {
  try {
    const mailOptions = {
      from: `"SWIFT Logistics" <${process.env.EMAIL_USER || 'noreply@swiftlogistics.com'}>`,
      to: shipment.sender_email || shipment.receiver_email,
      subject: `📦 Shipment Update - ${shipment.tracking_number}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0066ff 0%, #0052cc 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">📍 Shipment Update</h1>
          </div>
          
          <div style="background: white; padding: 30px; border: 1px solid #f0f0f0; border-radius: 0 0 8px 8px;">
            <h2 style="color: #0066ff;">Your package is on the move!</h2>
            
            <div style="background: #f0f9ff; padding: 15px; border-radius: 6px; border-left: 4px solid #0066ff; margin: 20px 0;">
              <p style="margin: 0; font-size: 16px; font-weight: bold; color: #0066ff;">${update.status.toUpperCase()}</p>
              <p style="margin: 5px 0; color: #333;">${update.location || 'In transit'}</p>
              <p style="margin: 5px 0; color: #666; font-size: 14px;">${new Date(update.timestamp).toLocaleString()}</p>
            </div>
            
            <p style="color: #666;">
              <strong>Tracking Number:</strong> ${shipment.tracking_number}
            </p>
            
            <a href="http://localhost:3000/tracking" style="display: inline-block; padding: 10px 20px; background: #0066ff; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0;">View Full Details</a>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Update email sent to ${mailOptions.to}`);
    return true;
  } catch (error) {
    console.error('Error sending update email:', error);
    return false;
  }
}

// Send chat message notification email
async function sendChatNotification(email, visitorName) {
  try {
    const mailOptions = {
      from: `"SWIFT Support" <${process.env.EMAIL_USER || 'noreply@swiftlogistics.com'}>`,
      to: email,
      subject: 'New Message from SWIFT Support Team',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0066ff 0%, #0052cc 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">💬 New Message</h1>
          </div>
          
          <div style="background: white; padding: 30px; border: 1px solid #f0f0f0; border-radius: 0 0 8px 8px;">
            <p style="color: #333;">Hi ${visitorName},</p>
            <p style="color: #666;">We have sent you a message! Click the link below to view it:</p>
            
            <a href="http://localhost:3000/chat" style="display: inline-block; padding: 10px 20px; background: #0066ff; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0;">View Message</a>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending chat notification:', error);
    return false;
  }
}

module.exports = {
  sendShipmentConfirmation,
  sendShipmentUpdate,
  sendChatNotification
};
