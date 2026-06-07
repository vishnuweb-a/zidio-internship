import express from 'express' 
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import authUserRoutes from './routes/userAuth.routes.js'



const app = express()
app.use(cookieParser())

app.use(cors())
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use('/api/auth', authUserRoutes)



export default  app 