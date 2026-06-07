import authUser from '../model/userAuth.model.js';
import sendVerificationEmail from '../services/mail.service.js';
import {client}  from '../utils/redis.js';
import  jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import credentials from '../config/config.js'



const registerUser = async (req,res)=>{
   const {username,email,password,role = 'user',verified = false} = req.body
   try{
    const existingUser = await authUser.findOne({$or : [{username},{email}]})
    if(existingUser){
      return res.status(400).json({message : 'User already exists'})
    }

    const hashedPassword = await bcrypt.hash(password,10)
    const newUser = new authUser({username,email,password : hashedPassword,role,verified})
    await newUser.save()


   
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
     client.setEx(email,300,otp)
    await sendVerificationEmail(email, otp);

    res.status(201).json({message : 'User created successfully'})
   } catch (error) {
    res.status(500).json({message : 'Error creating user'})
   }
}


const verifyUser = async (req,res)=>{
    const {email,otp} = req.body
    try{
        const storedOtp = await client.get(email)
        if(!storedOtp){
            return res.status(400).json({message : 'Invalid or expired OTP'})
        }
        if(storedOtp !== otp){
            return res.status(400).json({message : 'Invalid OTP'})
        }
        await client.del(email)
        const user = await authUser.findOneAndUpdate(
            {email},
            {verified : true},
            {new : true}
        )
        if(!user){
            return res.status(404).json({message : 'User not found'})
        }
        const token = jwt.sign({id : user._id, role : user.role}, credentials.secret_key, {expiresIn : '1h'})

        client.setEx(`token:${user._id}`,3600,token)
        res.cookie('token', token, {httpOnly : true, secure : true, sameSite : 'strict', maxAge : 3600000})
        res.status(200).json({message : 'Email verified successfully', user, token})
    } catch (error) {
        res.status(500).json({message : 'Error verifying email'})
    }
}


const loginUser = async (req,res)=>{
  const {email,password} = req.body
  try {
      const isUser = await authUser.findOne({email})
      if(!email){
          return res.status(400).json({message : 'Invalid email or password'})
      }
      const isPasswordValid = await bcrypt.compare(password,isUser.password)
      if(!isPasswordValid){
          return res.status(400).json({message : 'Invalid email or password'})
      }
      const token = jwt.sign({id : isUser._id, role : isUser.role}, credentials.secret_key, {expiresIn : '1h'})

      client.setEx(`token:${isUser._id}`,3600,token)
      res.cookie('token', token, {httpOnly : true, secure : true, sameSite : 'strict', maxAge : 3600000})
      res.status(200).json({message : 'Login successful', user : isUser, token})
  } catch (error) {
      res.status(500).json({message : 'Error logging in'})
  }
}
const  logoutUser = async (req,res)=>{
    const token = req.cookies.token
    if(!token){
        return res.status(400).json({message : 'No token provided'})
    }
    try { 
        const decoded = jwt.verify(token, credentials.secret_key)
        await client.del(`token:${decoded.id}`)
        res.clearCookie('token')
        res.status(200).json({message : 'Logout successful'})
    } catch (error) {
        res.status(500).json({message : 'Error logging out'})
    }
}

const forgotPassword = async (req,res)=>{
   
  const {email} = req.body
  try {
      const user = await authUser.findOne({email})
      if(!user){
          return res.status(400).json({message : 'User not found'})
      }
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      await client.setEx(email,300,otp)
      await sendVerificationEmail(email, otp);
      res.status(200).json({message : 'OTP sent successfully'})
  } catch (error) {
      res.status(500).json({message : 'Error sending OTP'})
        
  }

}

const validateForgotPassword = async (req,res)=>{
    const {email,otp} = req.body
    try {
        const storedOtp = await client.get(email)
       if(!storedOtp){
        return res.status(404).json({message : 'Invalid or expired OTP'})
       }
       const user = await authUser.findOne({email})
       if(!user){
        return res.status(404).json({message : 'User not found'})
       }
         const token = jwt.sign({id : user._id, role : user.role}, credentials.secret_key, {expiresIn : '1h'})

        client.setEx(`token:${user._id}`,3600,token)
        res.cookie('token', token, {httpOnly : true, secure : true, sameSite : 'strict', maxAge : 3600000})

        res.status(200).json({message : 'OTP verified successfully', user, token})
    } catch (error) {
        res.status(500).json({message : 'Error validating OTP'} )
       }
}

  const me = async (req,res)=>{
      
    const token = req.cookies.token
    const decoded = jwt.verify(token, credentials.secret_key)
    try {
    const user = await authUser.findById(decoded.id)
    res.status(200).json({
      "username" : user.name,
      "email" : user.email,
      "role" : user.role,
      "verified" : user.verified
    })
  }  catch(err){
      res.status(500).json({message : 'Error fetching user'})
  }
  }

export {registerUser,verifyUser,loginUser,logoutUser,forgotPassword,validateForgotPassword,me}