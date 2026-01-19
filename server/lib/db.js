import mongoose from "mongoose";

export const connectDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);

        const client = mongoose.connection;
        
        // Monitoring the connection status
        client.on('error', (err) => {
            console.error(`Database connection error: ${err}`);
        });
        return client;

    }catch(error){
        console.error(`Error: ${error.message}`);
        process.exit(1); //exit process with failure
    }

}