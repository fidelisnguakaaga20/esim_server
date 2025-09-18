import express from 'express';
import dotenv from 'dotenv';
import { connect_db } from './config/db.js';
import { server_app } from './app.js';
import { stopTokenManager } from './jobs/token_manager.js';

// Configure environment
dotenv.config();

// 🎯 Create and configure the Express app (same logic as your index.ts)
export const createConfiguredApp = async (): Promise<express.Application> => {
  const app = express();

  try {
    // Connect to database (same as your index.ts)
    await connect_db();

    // Setup your Express app (same as your index.ts)
    await server_app(app);

    console.log('✅ App configured successfully');
    return app;
  } catch (error) {
    console.error('❌ Failed to configure app:', error);
    throw error;
  }
};

// Graceful shutdown
process.on('SIGINT', () => {
  stopTokenManager();
  process.exit();
});

process.on('SIGTERM', () => {
  stopTokenManager();
  process.exit();
});

// 📤 Export a default configured app instance
let configuredApp: express.Application | null = null;

export const getConfiguredApp = async (): Promise<express.Application> => {
  if (!configuredApp) {
    configuredApp = await createConfiguredApp();
  }
  return configuredApp;
};

export default getConfiguredApp;
