
import mongoose from "mongoose"

const connectDB = async()=>{
try
{
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Mongogodb connected')

}catch(error){
  console.error("Mongodb connection failed; retrying in 5 seconds:", error.message);
  setTimeout(connectDB, 5000);
}
}
export default connectDB;