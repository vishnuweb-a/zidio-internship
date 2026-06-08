import app from './src/app.js'
import credentials from './src/config/config.js'
import connectDb from './src/db/db.js'
import {connectRedis} from './src/utils/redis.js'
import http from 'http'
import { initSocket,getIO}  from './src/socket.io/socketManager.js'

import {registerSocket}  from './src/socket.io/index.io.js'

connectDb()
connectRedis()

const server = http.createServer(app);
initSocket(server);
  
  const io = getIO();

  
  registerSocket(io);

const PORT = credentials.port || 5000

server.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})