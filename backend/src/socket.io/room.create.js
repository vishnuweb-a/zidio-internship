const roomConnection = (io, socket) => {
  socket.on("join-room", (userId, roomId) => {
     socket.join(roomId);
     // Notify everyone else in the room
     socket.to(roomId).emit("user-joined", `${userId} joined the room`);
     // Send a confirmation event back to the user who just joined
     socket.emit("room-connected", `You successfully joined room ${roomId}`);
  });
}

const roomDisconnection = (io, socket) => {
  socket.on("leave-room", (userId, roomId) => {
      socket.to(roomId).emit("user-left", `${userId} left the room`);
      socket.leave(roomId);
  });
}

const roomJoining = (io,socket)=>{
     socket.on("join-room",(userId,roomId)=>{
        socket.join(roomId)
        socket.to(roomId).emit("user-joined",`${userId} joined the room`)

     })
}

export {roomConnection,roomDisconnection,roomJoining}