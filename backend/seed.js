import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Contact } from './models/Contact.js';
import { Deal } from './models/Deal.js';
import { User } from './models/User.js';

dotenv.config();

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern-crm';

const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB. Clearing old data...');
    
    await Contact.deleteMany({});
    await Deal.deleteMany({});
    await User.deleteMany({});

    console.log('Creating default user...');
    await User.create({
      name: 'Admin User',
      email: 'admin@crm.com',
      password: 'password123'
    });

    console.log('Inserting seed data...');
    
    await Contact.insertMany([
      { name: 'Alex Thompson', email: 'alex.t@acmecorp.com', phone: '+1-555-0101', status: 'Active', avatarColor: '#2ED480', revenue: 12400 },
      { name: 'Sarah Miller', email: 'smiller@starkinds.com', phone: '+1-555-0102', status: 'Negotiating', avatarColor: '#9333EA', revenue: 84000 },
      { name: 'James Wilson', email: 'j.wilson@globex.co', phone: '+1-555-0103', status: 'Inactive', avatarColor: '#64748B', revenue: 0 },
      { name: 'Elena Rodriguez', email: 'elena@massive.net', phone: '+1-555-0104', status: 'Active', avatarColor: '#3B82F6', revenue: 4250 },
      { name: 'Michael Chen', email: 'm.chen@quantum.io', phone: '+1-555-0105', status: 'Active', avatarColor: '#F59E0B', revenue: 32000 },
      { name: 'Lisa Park', email: 'lisa.park@nexgen.com', phone: '+1-555-0106', status: 'Negotiating', avatarColor: '#EF4444', revenue: 18500 },
    ]);

    await Deal.insertMany([
      { title: 'Enterprise License', value: 45000, stage: 'Discovery', ownerName: 'Alex Thompson', probability: 80 },
      { title: 'Q3 Expansion', value: 120000, stage: 'Proposal', ownerName: 'Sarah Miller', probability: 40 },
      { title: 'Standard Tier 2', value: 5000, stage: 'Negotiation', ownerName: 'Elena Rodriguez', probability: 90 },
      { title: 'Cloud Migration', value: 67000, stage: 'Discovery', ownerName: 'Michael Chen', probability: 65 },
      { title: 'Annual Renewal', value: 28000, stage: 'Closed Won', ownerName: 'Lisa Park', probability: 100 },
    ]);

    console.log('Database seeded successfully!');
    console.log('Default login: admin@crm.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
