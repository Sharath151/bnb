const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

async function sendWhatsApp(booking) {
  try {
    const message = `
🏨 *New Booking Alert* 📢

👤 *Name:* ${booking.name}
📱 *Phone:* ${booking.phone}
📅 *Check-in:* ${booking.checkIn.toLocaleDateString()}
📅 *Check-out:* ${booking.checkOut.toLocaleDateString()}
👥 *Guests:* ${booking.guests}
🏠 *Room Type:* ${booking.roomType}
💬 *Message:* ${booking.message || 'No message'}

🔔 *Status:* ${booking.status}
📅 *Booked on:* ${booking.createdAt.toLocaleDateString()}
    `.trim();

    await client.messages.create({
      from: process.env.TWILIO_PHONE || 'whatsapp:+14155238886',
      to: process.env.ADMIN_PHONE,
      body: message
    });

    console.log('WhatsApp notification sent successfully');
  } catch (error) {
    console.error('Error sending WhatsApp notification:', error);
    throw error;
  }
}

module.exports = sendWhatsApp;
