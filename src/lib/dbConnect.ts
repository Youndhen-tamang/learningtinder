// import mongoose from "mongoose";

// type connectionState = {
//   isConnected?: boolean;
// }
// const MONGODB_URI = process.env.MONGODB_URI;
// const connection : connectionState= {}

// async function dbConnect():Promise<void>{
//   if(connection.isConnected){
//     return;
//   }

//   try {
//     const db = await mongoose.connect(MONGODB_URI as string);
//     console.log("Connected to MongoDB");
//     connection.isConnected = db.connections[0].readyState === 1;

//   } catch (error) {
//     console.error("Error connecting to MongoDB:", error);
//     process.exit(1);
//   }
  
//   }


//   export default dbConnect;
import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?:number
}

const connection : ConnectionObject={}

async function dbConnect():Promise<void> {
  if(connection.isConnected){
    console.log("Already connected to database")
    return;
  }
    try {
      const db = await mongoose.connect(process.env.MongoDB_Url || `conneted to Port3000`,)
      console.log(db)
      connection.isConnected = db.connections[0].readyState;
      console.log("what db connections includes:",db.connections[0].readyState)
      console.log("Db connected successfully",db.connections[0].name);

    } catch (error) {
      console.log("Database connection failed",error)
      process.exit(1)
    }
  
 
}

export default dbConnect;