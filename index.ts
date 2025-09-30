import express from 'express';
import dotenv from 'dotenv';
import { connect_db } from './src/config/db.js';
import { server_app } from './src/app.js';
import { configs } from './src/config/index.js';
import { stopTokenManager } from './src/jobs/token_manager.js';

dotenv.config();

const app = express();

export const createApp = async (): Promise<express.Application> => {
  // Connect to database
  await connect_db();

  // Setup your Express app
  await server_app(app);

  return app;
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

// 🚀 For local development (same as your original code)
const StartServer = async () => {
  const { PORT } = configs;
  const port = '4700';

  try {
    // Use the same createApp function
    const configuredApp = await createApp();

    configuredApp
      .listen(PORT || port, () => {
        console.log(`🚀 Server listening on port ${PORT || port}`);
      })
      .on('error', (err) => {
        console.log('❌ Server error:', err);
        process.exit(1);
      });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

export default app;

if (import.meta.url === `file://${process.argv[1]}`) {
  StartServer();
}

// // ✅ Run only if executed directly (not when imported by Lambda)
// if (require.main === module) {
//   StartServer();
// }

// MONGODB_URI=mongodb+srv://Godfirst:joshua1212@nodeexpressproject.b2bha.mongodb.net/E_SIM?retryWrites=true&w=majority
// MONGODB_URI=mongodb+srv://Envilon:EnvilonTechX2025@envilon.cg1maur.mongodb.net/E_SIM?retryWrites=true&w=majority

// ESIM_ZETEXA_EMAIL=info@envilontechx.com
// ESIM_ZETEXA_PASSWORD=Envilontechx@e51M

// ESIM_ZETEXA_EMAIL=demo@zetexa.com
// ESIM_ZETEXA_PASSWORD=@1Sim4Life
