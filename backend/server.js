import app from './src/app.js'
import credentials from './src/config/config.js'
import connectDb from './src/db/db.js'

connectDb()

const PORT = credentials.port || 5000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})