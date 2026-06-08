import { getRooms } from "../controller/joinroom.controller.js";

import { createRoom } from "../controller/teamInvite.controller.js";
import {Router} from  'express' ;

const Room = Router()

Room.post('/createRoom',createRoom)
Room.get('/getRooms/:roomId',getRooms)

export default Room