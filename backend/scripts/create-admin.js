import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/trekking_adventure');
    console.log('✅ Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'midnight@trekking.com' });

    if (existingAdmin) {
      console.log('⚠️  Admin account already exists.');
    } else {
      // Create admin
      await User.create({
        email: 'midnight@trekking.com',
        password: 'midnight-trekkers'
      });
      console.log('✅ Admin account created successfully!');
      console.log('Username: midnight@trekking.com');
      console.log('Password: midnight-trekkers');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
