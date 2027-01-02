import mongoose from "mongoose";

type connectionValidation = {
    isConnected?: number
}

const connection : connectionValidation = {}

export async function dbConnection() : Promise<void>{
    if(connection.isConnected){
        console.log("DB Already connected..")
        return
    }
    

    try{
        const db = await mongoose.connect(process.env.MONGO_URI || '' , {})
        connection.isConnected = db.connections[0].readyState
        console.log("DB Conncted successfully")
        console.log(db , db.connections[0].readyState)
    }catch(err){
        console.log("DB Connection failed " , err)
        process.exit(1)
    }
}