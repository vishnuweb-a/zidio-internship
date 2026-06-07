import {createClient}  from 'redis'

const client =  createClient({
    url : 'redis://localhost:6379'
})

const connectRedis = async ()=>{
   try {
      const status = await client.connect()
      if(!status){
          console.log('Error connecting to redis .')
      }
      console.log('Connected to redis successfully .')
   } catch (error) {
    console.log('Error connecting to redis .',error.message)
   }
}

export {client,connectRedis}
