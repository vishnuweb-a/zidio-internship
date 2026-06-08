import  authUser from '../model/userAuth.model.js'

import jwt  from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import credentials from '../config/config.js'
import {client} from '../utils/redis.js'

const checkAuth = (req,res,next)=>{
    const token = req.cookies.token
    if(!token){
       return res.status(401).json({message : 'Unauthorized'})
    }
    const decoded = jwt.verify(token, credentials.secret_key)
    const user = authUser.findById(decoded.id)
    if(!user){
        return res.status(401).json({message : 'Unauthorized'})
    }
     req.user = user
     next()

}
export default checkAuth
