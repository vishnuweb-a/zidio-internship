import dotenv from 'dotenv'

dotenv.config()

if(!process.env.PORT || !process.env.MONGO_URL|| !process.env.PASSKEY|| !process.env.EMAIL_USER|| !process.env.SECRET_KEY){
    console.error("Error: Missing required environment variables. Please check your .env file.");
    process.exit(1);
}

const credentials = {
   port : process.env.PORT,
   mongo_url : process.env.MONGO_URL,
   passkey : process.env.PASSKEY,
    email_user : process.env.EMAIL_USER,
    secret_key : process.env.SECRET_KEY
}

export default credentials