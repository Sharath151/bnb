# 🏨 Hotel Booking System - FREE WhatsApp Integration

A **complete, FREE hotel booking system** with WhatsApp Click-to-Chat notifications, built with React, Node.js, Express, and MongoDB.

## ✨ Features

- 📝 **Smart Booking Form** - Clean, responsive interface with validation
- 📱 **FREE WhatsApp Notifications** - Click-to-Chat (no API costs!)
- 🗂️ **Admin Dashboard** - Manage bookings with status updates
- 🎨 **Modern UI** - Built with Tailwind CSS and React
- 🔄 **Real-time Updates** - Live booking status management
- 📊 **Booking Statistics** - View metrics and filters
- 📧 **Optional Email Notifications** - EmailJS integration (free)

## 🏗️ Tech Stack

### Frontend
- **React** (Vite)
- **Tailwind CSS** - Modern styling
- **React Router** - Navigation
- **Axios** - API calls
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database (MongoDB Atlas)
- **Mongoose** - ODM

### WhatsApp Integration
- **WhatsApp Click-to-Chat** - 100% FREE
- **No API required** - Direct WhatsApp integration
- **Instant notifications** - User clicks send

### Hosting
- **Frontend** - Vercel (FREE)
- **Backend** - Render (FREE)
- **Database** - MongoDB Atlas (FREE)

## 📁 Project Structure

```
web/
├── backend/
│   ├── models/
│   │   └── Booking.js          # Booking data model
│   ├── routes/
│   │   └── booking.js          # API routes
│   ├── package.json
│   ├── server.js               # Express server
│   ├── .env.example            # Environment variables template
│   └── render.yaml             # Render deployment config
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookingForm.jsx     # Booking form with WhatsApp
│   │   │   ├── AdminDashboard.jsx  # Admin panel
│   │   │   ├── Home.jsx           # Landing page
│   │   │   └── Navbar.jsx         # Navigation
│   │   ├── utils/
│   │   │   └── email.js           # Optional EmailJS setup
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── vercel.json             # Vercel deployment config
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (FREE)

### 1. Clone and Setup Backend

```bash
cd backend
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Update `.env` with:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/booking-system
PORT=5000
```

### 3. Start Backend

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 4. Setup Frontend

```bash
cd ../frontend
npm install
```

### 5. Update WhatsApp Number

Edit `frontend/src/components/BookingForm.jsx` and change this line:
```javascript
const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
```
Replace `919876543210` with your actual WhatsApp number.

### 6. Start Frontend

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📱 WhatsApp Integration (FREE!)

### How It Works
1. User fills booking form
2. Data is saved to database
3. WhatsApp opens automatically with pre-filled message
4. User clicks "Send" - Done! 🎉

### Benefits
- ✅ **100% FREE** - No API costs
- ✅ **No setup required** - Works instantly
- ✅ **High delivery** - Direct WhatsApp
- ✅ **User control** - User decides when to send

### WhatsApp Message Format
```
Hi, I want to book a room:

👤 Name: John Doe
📱 Phone: +91 9876543210
📅 Check-in: 2024-04-15
📅 Check-out: 2024-04-17
👥 Guests: 2
🏠 Room Type: Deluxe
💬 Message: Early check-in requested

Please confirm my booking! 🙏
```

## 📧 Optional Email Notifications (FREE)

Want email notifications too? Use EmailJS:

### Setup EmailJS
1. Go to [emailjs.com](https://www.emailjs.com/) - FREE account
2. Create email service (Gmail, Outlook, etc.)
3. Create email template
4. Get your Service ID, Template ID, and User ID

### Enable in Code
1. Install: `npm install emailjs-com`
2. Update `frontend/src/utils/email.js` with your IDs
3. Uncomment the import and function call in `BookingForm.jsx`

## 🗄️ Database Schema

### Booking Model
```javascript
{
  name: String,           // Customer name
  phone: String,          // Phone number
  checkIn: Date,          // Check-in date
  checkOut: Date,         // Check-out date
  guests: Number,         // Number of guests
  roomType: String,       // Room type (Standard, Deluxe, Suite, Presidential)
  message: String,        // Special requests (optional)
  status: String,         // pending | confirmed | cancelled
  createdAt: Date         // Booking timestamp
}
```

## 🛠️ API Endpoints

### Bookings
- `POST /api/booking/book` - Create new booking
- `GET /api/booking` - Get all bookings
- `GET /api/booking/:id` - Get single booking
- `PUT /api/booking/:id` - Update booking status
- `DELETE /api/booking/:id` - Delete booking

### Example Request
```javascript
// Create booking
POST /api/booking/book
{
  "name": "John Doe",
  "phone": "+91 9876543210",
  "checkIn": "2024-04-15",
  "checkOut": "2024-04-17",
  "guests": 2,
  "roomType": "Deluxe",
  "message": "Early check-in requested"
}
```

## 🚀 Deployment

### Backend (Render - FREE)
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your GitHub repository
4. Set `MONGODB_URI` environment variable
5. Deploy!

### Frontend (Vercel - FREE)
1. Push code to GitHub
2. Import project on Vercel
3. Update WhatsApp number in code
4. Deploy!

### Environment Variables for Production

**Render (Backend):**
- `MONGODB_URI` - MongoDB Atlas connection string

## 🎯 Usage

### For Customers
1. Visit the website
2. Click "Book Now"
3. Fill in booking details
4. Click "Book Now & WhatsApp"
5. WhatsApp opens with pre-filled message
6. Click Send - Booking confirmed! 🎉

### For Admins
1. Go to `/admin` route
2. View all bookings in database
3. Filter by status (pending, confirmed, cancelled)
4. Update booking status
5. Delete bookings if needed

### WhatsApp Notifications
When a user submits a booking:
- 📱 WhatsApp opens automatically
- 📊 Message contains all booking details
- 🔔 User clicks Send - Instant notification!
- 💾 All data saved in database

## 🔧 Troubleshooting

### Common Issues

**WhatsApp not opening?**
1. Check phone number format (must include country code)
2. Ensure no spaces in the URL
3. Test on mobile device for best results

**MongoDB connection error?**
1. Check connection string format
2. Verify IP whitelist in MongoDB Atlas
3. Ensure database user has correct permissions

**Frontend not connecting to backend?**
1. Check CORS configuration
2. Verify API endpoints are correct
3. Ensure backend is running

## 💡 Pro Tips

### For Better User Experience
- Add loading states
- Implement form validation
- Add success animations
- Include booking confirmation page

### For Business Growth
- Add Google Analytics
- Implement SEO optimization
- Add customer testimonials
- Include room photos

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support, please open an issue in the GitHub repository.

---

## 🎉 Why This System is PERFECT for Small Businesses

✅ **ZERO Cost** - No API fees, no subscriptions
✅ **INSTANT Setup** - Works in 5 minutes
✅ **HIGH RELIABILITY** - WhatsApp always works
✅ **USER FRIENDLY** - Everyone knows WhatsApp
✅ **PROFESSIONAL** - Clean, modern interface
✅ **SCALABLE** - Easy to add features later

**Real-world truth:** Most successful small hotels, homestays, and vacation rentals use exactly this approach - WhatsApp + simple database. It's what customers expect and what works reliably!

---

**Built with ❤️ for small businesses**
