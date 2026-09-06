import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('[MongoDB] MONGODB_URI not provided. Server will run with memory fallback/mock storage for testing.');
    return false;
  }

  if (isConnected) return true;

  try {
    const db = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = db.connections[0].readyState === 1;
    console.log('[MongoDB] Connected successfully to Database');
    return true;
  } catch (error) {
    console.error('[MongoDB] Connection error:', error.message);
    return false;
  }
}

export function getIsConnected() {
  return isConnected;
}
