const socketToemail = Map()
const emailToSocket = Map()

const roomConnection = (io, socket) => {

    emailToSocketIdMap.set(email, socket.id);
    socketidToEmailMap.set(socket.id, email);
  socket.on("join-room", (user, roomId,email) => {
     
     // Notify everyone else in the room
     io.to(roomId).emit(`${user} with emailID ${email} joined the room`);
     socket.join(roomId);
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



export {roomConnection,roomDisconnection}