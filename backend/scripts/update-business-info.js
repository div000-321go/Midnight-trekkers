import mongoose from 'mongoose';
import dotenv from 'dotenv';
import SiteSettings from '../models/SiteSettings.js';

dotenv.config();

const updateInfo = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/trekking_adventure');
    console.log('✅ Connected to MongoDB');

    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings();
    }

    // Update with user provided details
    settings.contactPhone = 'Vitthal: 81045 59751 / Haris: 9149684806';
    settings.contactEmail = 'midnighttrekkers2024@gmail.com';
    settings.socialInstagram = 'https://www.instagram.com/midnight_trekkers?igsh=MTZuZ3RpMGttNWx3Yw%3D%3D&utm_source=qr';
    
    // Add default placeholders for others if not set
    if (!settings.contactAddress || settings.contactAddress.includes('123 Adventure Plaza')) {
       settings.contactAddress = 'Dehradun, Uttarakhand';
    }
    
    await settings.save();
    console.log('✅ Business information updated successfully!');
    console.log('Phone:', settings.contactPhone);
    console.log('Email:', settings.contactEmail);
    console.log('Instagram:', settings.socialInstagram);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating settings:', error);
    process.exit(1);
  }
};

updateInfo();
