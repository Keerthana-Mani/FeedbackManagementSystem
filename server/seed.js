import { connectDB } from './config/db.js';
import seedData from './config/seed.js';

const run = async () => {
  try {
    await connectDB();
    await seedData();
    console.log('Database seeding complete');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

run();
