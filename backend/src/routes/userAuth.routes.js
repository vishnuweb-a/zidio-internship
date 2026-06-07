import {Router} from 'express'
import {registerUser, verifyUser, loginUser, logoutUser, forgotPassword, validateForgotPassword,me} from '../controller/userAuth.controller.js'
import { registerLimiter, loginLimiter, otpLimiter } from '../middleware/authMiddleware.js'
const authUserRoutes  = Router()

authUserRoutes.post('/register', registerLimiter, registerUser)
authUserRoutes.post('/verify', otpLimiter, verifyUser)
authUserRoutes.post('/login', loginLimiter, loginUser)
authUserRoutes.post('/logout', logoutUser)
authUserRoutes.post('/forgot-password', forgotPassword)
authUserRoutes.post('/validate-forgot-password', validateForgotPassword)
authUserRoutes.get('/me', me)


export default authUserRoutes