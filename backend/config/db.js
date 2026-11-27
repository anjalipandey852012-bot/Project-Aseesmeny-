import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer = null;

export async function connectDB() {
  const configuredUri = process.env.MONGO_URI;
  const forceMemory = process.env.USE_MEMORY_DB === 'true';

  if (configuredUri && !forceMemory) {
    try {
      const conn = await mongoose.connect(configuredUri, {
        serverSelectionTimeoutMS: 4000,
      });
      console.log(`[DB] Connected to MongoDB: ${conn.connection.host}`);
      return conn;
    } catch (err) {
      if (process.env.NODE_ENV === 'production') {
        throw err;
      }
      console.warn(`[DB] External MongoDB unreachable (${err.message}). Starting local embedded MongoDB...`);
    }
  }

  // Persistent embedded MongoDB instance for local dev when external mongod isn't installed
  const dbPath = path.resolve(process.cwd(), '.mongo-data');
  fs.mkdirSync(dbPath, { recursive: true });

  memoryServer = await MongoMemoryServer.create({
    instance: {
      dbName: 'anjavash',
      dbPath,
      storageEngine: 'wiredTiger',
    },
  });

  const memUri = memoryServer.getUri();
  const conn = await mongoose.connect(memUri);
  console.log(`[DB] Connected to embedded MongoDB instance at ${dbPath}`);
  return conn;
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
