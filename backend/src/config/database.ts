import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    const conn = await mongoose.connect(mongoURI);

    console.log(`[v0] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database connection failed';
    console.error(`[v0] MongoDB Connection Error: ${message}`);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('[v0] MongoDB Disconnected');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database disconnection failed';
    console.error(`[v0] MongoDB Disconnection Error: ${message}`);
    process.exit(1);
  }
};
