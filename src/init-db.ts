import { initializeDB } from './lib/db';
import { TrendService } from './lib/trendService';

// Initialize database and seed with data
async function initialize() {
  try {
    console.log('Initializing database...');
    initializeDB();

    // Check if we need to seed data
    const trends = await TrendService.getAllTrends(1);
    if (trends.length === 0) {
      console.log('Seeding database with initial trends...');
      await TrendService.seedDatabase();
      console.log('Database seeded successfully!');
    } else {
      console.log('Database already initialized with trends');
    }
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}

initialize();
