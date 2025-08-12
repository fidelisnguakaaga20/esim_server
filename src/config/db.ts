import mongoose from 'mongoose';
import { configs } from '.';

const { DB_URL } = configs;

const connect_db = async (): Promise<void> => {
  try {
    await mongoose.connect(DB_URL as string);

    console.log('✅ Database connected successfully');
  } catch (e) {
    console.error('❌ Failed to connect to database:', e);
  }
};

export { connect_db };
