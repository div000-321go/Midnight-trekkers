import mongoose from 'mongoose';
import dotenv from 'dotenv';
import SiteSettings from '../models/SiteSettings.js';

dotenv.config();

const updateLocation = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/trekking_adventure');
    console.log('✅ Connected to MongoDB');

    let settings = await SiteSettings.findOne();
    if (settings) {
      settings.contactAddress = 'Mumbai, Maharashtra';
      await settings.save();
      console.log('✅ Updated contact address to Mumbai, Maharashtra');
    } else {
      await SiteSettings.create({
        contactAddress: 'Mumbai, Maharashtra'
      });
      console.log('✅ Created initial settings with Mumbai location');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating location:', error);
    process.exit(1);
  }
};

updateLocation();
