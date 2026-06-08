import room from '../model/room.model.js'

const createRoom = async (req,res)=>{
      
     const {roomId, roomName, isExpire = false} = req.body;
     
     if(!roomName || !roomId){
        return res.status(400).json({message : 'Room name and roomId are required'})
     }
     
     try{
      const newRoom = await room.create({
        createdBy : req.user._id,
        roomId,
        roomName,
        isExpire,
        createdAt : Date.now()
      })

      res.status(201).json({message : 'Room created successfully', roomId: newRoom.roomId, newRoom})
         
     }catch(err){
      res.status(500).json({message : 'Error creating room'})
     }
}

export { createRoom }
