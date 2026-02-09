import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Trek from '../models/Trek.js';
import Review from '../models/Review.js';
import SiteSettings from '../models/SiteSettings.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/trekking_adventure');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Trek.deleteMany();
    await Review.deleteMany();
    await SiteSettings.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Create admin
    const admin = await User.create({
      email: 'midnight@trekking.com',
      password: 'midnight-trekkers'
    });
    console.log('👤 Created admin');

    // Sample trek data
    const treks = [
      {
        title: 'Everest Base Camp Trek',
        location: 'Nepal',
        region: 'Himalayas',
        description: 'Experience the ultimate adventure trekking to the base of the world\'s highest mountain. This iconic journey takes you through Sherpa villages, ancient monasteries, and breathtaking landscapes. Witness the majestic Mount Everest up close while immersing yourself in the rich culture of the Khumbu region.',
        shortDescription: 'Journey to the base of the world\'s highest mountain through Sherpa villages and ancient monasteries.',
        images: [
          { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920', publicId: '' }
        ],
        price: 2500,
        duration: { days: 14, nights: 13 },
        difficulty: 'Challenging',
        maxAltitude: 5545,
        bestSeason: ['Spring', 'Autumn'],
        itinerary: [
          {
            day: 1,
            title: 'Arrival in Kathmandu',
            description: 'Arrive at Tribhuvan International Airport and transfer to hotel. Briefing about the trek.',
            altitude: 1400,
            distance: 0,
            duration: 'N/A'
          },
          {
            day: 2,
            title: 'Fly to Lukla, Trek to Phakding',
            description: 'Early morning flight to Lukla. Begin trek to Phakding village.',
            altitude: 2610,
            distance: 8,
            duration: '3-4 hours'
          }
        ],
        inclusions: [
          'Airport transfers',
          'Domestic flights (Kathmandu-Lukla-Kathmandu)',
          'Accommodation in tea houses',
          'All meals during trek',
          'Experienced guide and porters',
          'Trekking permits'
        ],
        exclusions: [
          'International flights',
          'Travel insurance',
          'Personal equipment',
          'Tips for guides and porters'
        ],
        thingsToCarry: [
          'Trekking boots',
          'Warm clothing',
          'Sleeping bag',
          'Water bottle',
          'First aid kit'
        ],
        rating: 4.8,
        numReviews: 45,
        featured: true,
        available: true,
        maxGroupSize: 12,
        category: 'Weekend'
      },
      {
        title: 'Annapurna Circuit Trek',
        location: 'Nepal',
        region: 'Himalayas',
        description: 'One of the most diverse treks in the world, the Annapurna Circuit offers stunning mountain views, diverse landscapes, and rich cultural experiences. Traverse through subtropical forests, alpine meadows, and arid high-altitude plateaus.',
        shortDescription: 'A diverse trek through subtropical forests, alpine meadows, and high-altitude plateaus.',
        images: [
          { url: 'https://images.unsplash.com/photo-1464822759844-d150ad6c0feb?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920', publicId: '' }
        ],
        price: 1800,
        duration: { days: 16, nights: 15 },
        difficulty: 'Challenging',
        maxAltitude: 5416,
        bestSeason: ['Spring', 'Autumn'],
        itinerary: [
          {
            day: 1,
            title: 'Drive to Besisahar',
            description: 'Scenic drive from Kathmandu to Besisahar, the starting point of the trek.',
            altitude: 760,
            distance: 0,
            duration: '6-7 hours'
          }
        ],
        inclusions: [
          'Transportation',
          'Accommodation',
          'All meals',
          'Guide and porters',
          'Permits'
        ],
        exclusions: [
          'International flights',
          'Insurance',
          'Personal items'
        ],
        thingsToCarry: [
          'Trekking gear',
          'Warm clothes',
          'Sleeping bag'
        ],
        rating: 4.7,
        numReviews: 38,
        featured: true,
        available: true,
        maxGroupSize: 15,
        category: 'Weekend'
      },
      {
        title: 'Valley of Flowers Trek',
        location: 'Uttarakhand, India',
        region: 'Western Himalayas',
        description: 'A paradise for nature lovers and botanists, the Valley of Flowers is a UNESCO World Heritage Site. Trek through meadows carpeted with hundreds of species of alpine flowers, surrounded by snow-capped peaks.',
        shortDescription: 'A UNESCO World Heritage Site with meadows carpeted in hundreds of alpine flower species.',
        images: [
          { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920', publicId: '' }
        ],
        price: 850,
        duration: { days: 6, nights: 5 },
        difficulty: 'Moderate',
        maxAltitude: 3658,
        bestSeason: ['Monsoon', 'Summer'],
        itinerary: [
          {
            day: 1,
            title: 'Arrive at Haridwar',
            description: 'Arrive at Haridwar and drive to Govindghat.',
            altitude: 1828,
            distance: 0,
            duration: '8-9 hours'
          }
        ],
        inclusions: [
          'Transportation',
          'Accommodation',
          'Meals',
          'Guide',
          'Permits'
        ],
        exclusions: [
          'Personal expenses',
          'Insurance'
        ],
        thingsToCarry: [
          'Rain gear',
          'Camera',
          'Comfortable shoes'
        ],
        rating: 4.6,
        numReviews: 52,
        featured: true,
        available: true,
        maxGroupSize: 20,
        category: 'Weekend'
      },
      {
        title: 'Kedarkantha Peak Trek',
        location: 'Uttarakhand, India',
        region: 'Western Himalayas',
        description: 'Perfect for beginners, this winter trek offers stunning snow-covered landscapes and a rewarding summit climb. Experience the magic of winter in the Himalayas with clear skies and panoramic mountain views.',
        shortDescription: 'A perfect winter trek for beginners with snow-covered landscapes and rewarding summit views.',
        images: [
          { url: 'https://images.unsplash.com/photo-1464822759844-d150ad6c0feb?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920', publicId: '' }
        ],
        price: 7500,
        duration: { days: 5, nights: 4 },
        difficulty: 'Easy',
        maxAltitude: 3810,
        bestSeason: ['Winter'],
        itinerary: [
          {
            day: 1,
            title: 'Drive to Sankri',
            description: 'Drive from Dehradun to Sankri village.',
            altitude: 1920,
            distance: 0,
            duration: '8 hours'
          }
        ],
        inclusions: [
          'Transportation',
          'Camping equipment',
          'Meals',
          'Guide',
          'Permits'
        ],
        exclusions: [
          'Personal gear',
          'Insurance'
        ],
        thingsToCarry: [
          'Winter gear',
          'Trekking boots',
          'Warm clothes'
        ],
        rating: 4.5,
        numReviews: 67,
        featured: false,
        available: true,
        maxGroupSize: 15,
        category: 'Weekend'
      },
      {
        title: 'Roopkund Lake Trek',
        location: 'Uttarakhand, India',
        region: 'Western Himalayas',
        description: 'Known as the Mystery Lake, Roopkund is famous for the hundreds of human skeletons found at its edge. This challenging trek takes you through dense forests, alpine meadows, and finally to the mysterious lake.',
        shortDescription: 'Trek to the mysterious lake known for ancient human skeletons, through dense forests and alpine meadows.',
        images: [
          { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920', publicId: '' }
        ],
        price: 9500,
        duration: { days: 8, nights: 7 },
        difficulty: 'Challenging',
        maxAltitude: 5029,
        bestSeason: ['Summer', 'Monsoon'],
        itinerary: [
          {
            day: 1,
            title: 'Drive to Lohajung',
            description: 'Drive from Kathgodam to Lohajung base camp.',
            altitude: 2320,
            distance: 0,
            duration: '10 hours'
          }
        ],
        inclusions: [
          'Transportation',
          'Camping',
          'Meals',
          'Guide and porters',
          'Equipment'
        ],
        exclusions: [
          'Personal items',
          'Insurance'
        ],
        thingsToCarry: [
          'Trekking gear',
          'Warm clothes',
          'Sleeping bag'
        ],
        rating: 4.4,
        numReviews: 29,
        featured: false,
        available: true,
        maxGroupSize: 12,
        category: 'Weekend'
      },
      {
        title: 'Stok Kangri Expedition',
        location: 'Ladakh, India',
        region: 'Trans-Himalayas',
        description: 'Climb one of the highest trekking peaks in India. This expedition combines high-altitude trekking with technical climbing, offering breathtaking views of the Ladakh range and the Karakoram.',
        shortDescription: 'Climb one of India\'s highest trekking peaks with technical climbing and stunning Ladakh views.',
        images: [
          { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920', publicId: '' },
          { url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920', publicId: '' }
        ],
        price: 3200,
        duration: { days: 9, nights: 8 },
        difficulty: 'Extreme',
        maxAltitude: 6153,
        bestSeason: ['Summer'],
        itinerary: [
          {
            day: 1,
            title: 'Arrive in Leh',
            description: 'Arrive at Leh airport and acclimatize to high altitude.',
            altitude: 3500,
            distance: 0,
            duration: 'N/A'
          }
        ],
        inclusions: [
          'Airport transfers',
          'Accommodation',
          'All meals',
          'Climbing guide',
          'Equipment',
          'Permits'
        ],
        exclusions: [
          'International flights',
          'Insurance',
          'Personal climbing gear'
        ],
        thingsToCarry: [
          'Climbing boots',
          'Crampons',
          'Ice axe',
          'Warm gear'
        ],
        rating: 4.9,
        numReviews: 18,
        featured: true,
        available: true,
        maxGroupSize: 8,
        category: 'Corporate'
      }
    ];

    // Generate slugs for each trek (insertMany bypasses pre-save hooks)
    const generateSlug = (title) => title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const treksWithSlugs = treks.map(trek => ({
      ...trek,
      slug: generateSlug(trek.title)
    }));

    const createdTreks = await Trek.insertMany(treksWithSlugs);
    console.log(`✅ Created ${treks.length} treks`);

    // Create Sample Reviews
    const reviews = [
      {
        trek: createdTreks[0]._id, // Everest Base Camp
        name: 'Sarah Johnson',
        rating: 5,
        comment: 'An absolutely incredible experience! The guides were knowledgeable, the scenery was breathtaking, and the entire journey was perfectly organized. This trek exceeded all my expectations.'
      },
      {
        trek: createdTreks[1]._id, // Annapurna Circuit
        name: 'Michael Chen',
        rating: 5,
        comment: 'The Annapurna Circuit was challenging but incredibly rewarding. The team made sure we were safe and comfortable throughout. Highly recommend for anyone looking for an adventure!'
      },
      {
        trek: createdTreks[2]._id, // Valley of Flowers
        name: 'Emma Williams',
        rating: 5,
        comment: 'A magical experience walking through fields of flowers. The guides were patient and shared amazing stories about the local flora. Perfect for nature lovers!'
      },
      {
        trek: createdTreks[5]._id, // Stok Kangri
        name: 'David Wilson',
        rating: 5,
        comment: 'Summit day was tough but the support from the team was phenomenal. Best expedition I have ever been on.'
      },
      {
        trek: createdTreks[0]._id,
        name: 'Priya Patel',
        rating: 4,
        comment: 'Great trek, well organized. The food was surprisingly good for high altitude. Would definitely trek with them again.'
      }
    ];

    await Review.insertMany(reviews);
    console.log(`✅ Created ${reviews.length} reviews`);

    // Create Site Settings
    const settings = await SiteSettings.create({
      siteName: 'Midnight Trekkers',
      contactPhone: 'Vitthal: 81045 59751 / Haris: 9149684806',
      contactEmail: 'midnighttrekkers2024@gmail.com',
      contactAddress: 'Mumbai, Maharashtra',
      socialInstagram: 'https://www.instagram.com/midnight_trekkers?igsh=MTZuZ3RpMGttNWx3Yw%3D%3D&utm_source=qr'
    });
    console.log('✅ Created Site Settings');

    console.log('\n🎉 Seed data created successfully!');
    console.log('\nAdmin Credentials:');
    console.log('Email: midnight@trekking.com');
    console.log('Password: midnight-trekkers');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

