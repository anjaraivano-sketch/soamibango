const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const { render } = require('@react-email/render');
const { ContactEmail } = require('./emails/ContactEmail');
require('dotenv').config();

const app = express();
app.use(express.json());

// Configuration CORS flexible
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [
      'http://localhost:8080',
      'http://localhost:5173',
      'https://soamibango.com',
      'https://www.soamibango.com',
    ];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
};
app.use(cors(corsOptions));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Test de connexion SMTP
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP Error:', error);
  } else {
    console.log('SMTP configuré correctement');
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  
  // Validation basique
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      error: 'Nom, email et message sont requis' 
    });
  }

  try {
    const html = render(ContactEmail({ name, email, message }));
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: 'contact@soamibango.com',
      replyTo: email,
      subject: `Nouveau message de ${name}`,
      html: html
    });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Erreur SMTP:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Erreur lors de l\'envoi du message' 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur contact en écoute sur le port ${PORT}`);
});
