import  mongoose  from 'mongoose'
import credentials from '../config/config.js'

const connectDb = async ()=>{
   try {
    const status = await mongoose.connect(credentials.mongo_url)
    if(!status){
       console.log("Error connnecting to database")
    }
    console.log("Connected to database successfully")
   }catch(err){
     console.log('Error connecting to database:', err.message)
   }
}

export default connectDb;

