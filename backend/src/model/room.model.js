import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  createdBy : {
    type : mongoose.Schema.Types.ObjectId,
    ref : 'authUser',
    required : true
  },
  
    roomId : {
      type : String,
      required : true ,
      unique : true
    },
    roomName : {
      type : String,
      required : true
    },
    isExpire : {
      type : Boolean,
      default : false 
    },
    createdAt : {
      type : Date,
      default : Date.now()
    }
    
  

  
})

const room = mongoose.model('room',roomSchema)

export default room

