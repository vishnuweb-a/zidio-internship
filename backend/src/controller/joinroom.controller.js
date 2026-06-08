import room from '../model/room.model.js'

const getRooms =  async (req,res)=>{
   const userId = req.user._id
   const room = req.params.roomId;
   try{
       isRoomExist = await room.findOne({roomId : room},{isExpire :false})
       if(!isRoomExist){
          return res.status(404).json({message : 'Room not found'})
       }
        

       res.status(200).json({
        "response" : "entered the room successfully "
       })

   }catch(err){
      res.status(500).json({message : 'Error getting rooms'})
   
   }
}

export {getRooms}