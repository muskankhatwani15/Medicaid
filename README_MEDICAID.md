# 🏥 Medicaid - Healthcare Delivery Platform

A modern, full-stack healthcare and pharmacy delivery platform built with React (frontend) and PHP (backend).  
Designed to provide patients an effortless way to explore doctors, order medicines, and access healthcare services online.



 🚀 Live Demo
🔗 [https://muskankhatwani15.github.io/Medicaid](https://muskankhatwani15.github.io/Medicaid)



 ✨ Features

- 🌐 Multi-page React Application with smooth routing
- 📱 Fully Responsive Design with modern UI/UX
- 🧾 Interactive Modules:
  - Contact Form
  - Doctor Appointment Booking
  - Medicine Order System
  - Discount & Plans Display
- ⚙️ PHP Backend for handling forms
- 💊 Partner Logos (Ranbaxy, Biocon, Cipla, Cadila)
- 🎨 Animations, gradients, and smooth scrolling
- 🧭 Consistent Navbar & Footer across all pages



 🧠 Tech Stack

# Frontend
- React 19
- React Router DOM
- Font Awesome Icons
- Custom CSS (Gradients, Animations)
- Google Fonts (Montserrat)

# Backend
- PHP 7.4+
- JSON-based data storage
- CORS-enabled API endpoints



 📁 Project Structure

medicaid-complete/
├── backend/
│ ├── contact.php # Contact form handler
│ ├── appointment.php # Doctor appointment handler
│ ├── order.php # Medicine order handler
│ └── data/ # JSON file storage
│
├── frontend/
│ ├── public/
│ │ └── index.html # Entry point HTML
│ ├── src/
│ │ ├── components/ # Navbar, Footer, Reusable UI
│ │ ├── pages/ # React pages (Home, Doctors, etc.)
│ │ ├── App.js # Routing setup
│ │ ├── App.css # Global styles
│ │ └── index.js # React entry file
│ └── package.json # Dependencies
└── README.md


 ⚙️ Setup Instructions

# Prerequisites
- Node.js ≥ 16
- Yarn or npm
- PHP ≥ 7.4 (XAMPP/WAMP recommended)

# Frontend Setup
cd frontend
yarn install
yarn start
Backend Setup

cd backend
php -S localhost:8000
💡 Frontend runs at http://localhost:3000
Backend runs at http://localhost:8000

🩺 Pages Overview
Page	Route	Description
🏠 Home	/	Hero section with stats and CTA
💊 Features	/features	Services & partner logos
👨‍⚕️ Doctors	/doctors	Doctor profiles with booking
💸 Discounts	/discounts	Health plans and offers
✉️ Contact	/contact	Contact form and info

⚡ JavaScript Functionality
✅ Smooth page transitions
✅ Form validation & submission
✅ Mobile hamburger menu
✅ Scroll animations
✅ Toast/alert notifications
✅ Dynamic React routing

🧩 PHP Backend
✅ Contact form (contact.php)
✅ Appointment booking (appointment.php)
✅ Medicine order (order.php)
✅ Data sanitization & JSON storage
✅ CORS enabled

Example API Calls
POST /contact.php
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "Your message"
}
POST /appointment.php
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "doctor": "Dr. Sunit Chaudhary",
  "date": "2024-01-15",
  "time": "10:00 AM",
  "reason": "Checkup"
}
POST /order.php
{
  "name": "John Doe",
  "phone": "1234567890",
  "address": "123 Main St",
  "medicines": "Paracetamol, Vitamin C",
  "prescriptionRequired": false
}
🎨 Color Palette
Purpose	Color
Primary	#ff4c68
Secondary	#ef8172
Success	#28a745
Warning	#ffc107
Text	#2d3748

📞 Contact Information
	Info	Details
📧 Email 	muskankhatwani15@gmail.com
📍 Location	India
🐦 Twitter	@Muskan

🪪 License
© 2020 Medicaid — Your trusted healthcare partner.
All rights reserved.

🧩 Notes
PHP backend stores submissions as JSON in /backend/data/
Works seamlessly across desktop, tablet, and mobile devices
All pharmaceutical logos sourced from official brand repositories
