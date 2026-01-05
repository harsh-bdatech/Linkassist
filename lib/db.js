import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      // Connection pooling optimization
      maxPoolSize: 10, // Maximum 10 connections in pool
      minPoolSize: 5, // Maintain minimum 5 connections
      socketTimeoutMS: 30000, // 30 second socket timeout
      serverSelectionTimeoutMS: 5000, // 5 second server selection timeout
      heartbeatFrequencyMS: 10000, // Check connection health every 10s
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log(
        "✅ MongoDB connected with optimized pooling (maxPool: 10, minPool: 5)"
      );
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error("❌ MongoDB connection failed:", e.message);
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
