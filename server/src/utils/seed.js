// Creates the sample employer account used by the demo jobs.
// Usage: npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';

export const SAMPLE_EMPLOYER = {
  name: 'Company Admin',
  email: 'admin@company.com',
  password: 'admin123',
  accountType: 'employer',
  profile: { description: 'Sample employer account' },
};

export async function seed() {
  if (await User.exists({ email: SAMPLE_EMPLOYER.email })) {
    console.log(`${SAMPLE_EMPLOYER.email} already exists, nothing to do.`);
    return;
  }
  await User.create(SAMPLE_EMPLOYER);
  console.log(`Created sample employer: ${SAMPLE_EMPLOYER.email} / ${SAMPLE_EMPLOYER.password}`);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('src/utils/seed.js')) {
  try {
    await connectDB();
    await seed();
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
