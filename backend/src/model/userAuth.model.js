import mongoose from 'mongoose';

const userAuthSchema = new mongoose.Schema({
  username : {
    type :String,
    required : true,
    unique : true
  },
  email : {
    type :String ,
    required: true,
    unique : true
  },
  password : {
    type : String,
    required : true
  },
  role : {
    type : String ,
    enum : ["admin","user"],
    required: true ,
    default : "user"
  },
  verified :  {
    type : Boolean,
    default : false

  }
})


const authUser = mongoose.model('authUser', userAuthSchema)
export default authUser