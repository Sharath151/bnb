// Optional EmailJS integration for FREE email notifications
// Install: npm install emailjs-com
// Setup: https://www.emailjs.com/

import emailjs from 'emailjs-com';

// Replace with your EmailJS credentials
const EMAILJS_SERVICE_ID = 'your_service_id';
const EMAILJS_TEMPLATE_ID = 'your_template_id';
const EMAILJS_USER_ID = 'your_user_id';

export const sendBookingEmail = async (bookingData) => {
  try {
    const templateParams = {
      to_email: 'your-email@example.com',
      from_name: bookingData.name,
      from_phone: bookingData.phone,
      check_in: bookingData.checkIn,
      check_out: bookingData.checkOut,
      guests: bookingData.guests,
      room_type: bookingData.roomType,
      message: bookingData.message || 'No special requests',
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_USER_ID
    );

    console.log('Email sent successfully:', response);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

// Instructions for EmailJS setup:
/*
1. Go to https://www.emailjs.com/ and create a free account
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with variables: {{to_email}}, {{from_name}}, {{from_phone}}, etc.
4. Get your Service ID, Template ID, and User ID
5. Replace the constants above with your IDs
6. Add this to your package.json: "emailjs-com": "^3.2.0"
7. Import and use in your booking form: import { sendBookingEmail } from './utils/email';
*/
