import mongoose from "mongoose";



const databaseConnection = async()=>{
    return await mongoose.connect(process.env.DB_URL).then(()=>console.log("Database Connected"))
    .catch(error=> console.log(`Error occured ${error.message}`));
}

export default databaseConnection;