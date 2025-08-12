import express from 'express';
import dotenv from 'dotenv';
import { connect_db } from './src/config/db.js';
import { server_app } from './src/app.js';
import { configs } from './src/config/index.js';

const app = express();

const StartServer = async () => {
  const { PORT } = configs;
  const port = '4700';

  dotenv.config();

  await connect_db();

  await server_app(app);

  app
    .listen(PORT || port, () => {
      console.log(`listening to port ${PORT}`);
    })
    .on('error', (err) => {
      console.log(err);
      process.exit();
    });
};

StartServer();
