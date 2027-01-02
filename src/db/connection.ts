import mongoose from "mongoose";

type connectionOtion = {
    isConnected?:  Number
}

const connection : connectionOtion = {}

export async function connnectToDB(): Promise<void>{
    if(connection.isConnected){
        console.log("DB Already connected")
        return 
    }

    try{

        const db = await mongoose.connect(process.env.MONGO_URI || '' , {} )
        connection.isConnected = db.connections[0].readyState
        console.log("DB connection successfully")
        console.log(db , db.connections[0].readyState)

    }catch(error){

        console.log("DB Connection failed " , error)
        process.exit(1)
    }
}