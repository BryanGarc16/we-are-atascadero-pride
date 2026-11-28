import mongoose from "mongoose";

let connection: Promise<typeof mongoose> | undefined;

/**
 * Connects to MongoDB for server code that needs database access.
 */
export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("Set MONGO_URI in .env.local to connect to MongoDB.");
  }

  connection ??= mongoose.connect(uri).catch((error) => {
    connection = undefined;
    throw error;
  });

  return connection;
}
