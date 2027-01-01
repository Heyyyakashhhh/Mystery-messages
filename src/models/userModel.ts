import {Schema , Document , mongoose} from 'mongoose';

export interface Message extends Document {
    content : string ;
    createdAt : Date ;
}

const MessageSchema : Schema <Message> = new Schema({

    content :{
        type : String ,
        required : true

    },
    createdAt : {
        type : Date ,
        required : true ,
        default : Date.now
    }

})

export interface User extends Document {
    username : string ;
    email: string;
    password :string;
    varificationCode : string ;
    varificationCodeExpires : Date ;
    isVerfied : boolean;
    message : Message[];

}


const UserSchema : Schema <User> = new Schema({
    username :{
        type :String,
        required :[ true , "Username is required" ],
        unique : true,

    },

    password :{
        type : String ,
        required : [ true , "Password is required" ]
        
    },

    email :{
        type : String ,
        required : [ true , "Email is required" ],
        match : [ /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ , "Please fill a valid email address" ],

    },
    varificationCode : {
        type : String ,
        required : [true , "Varification code is required" ]
    },
    varificationCodeExpires : {
        type : Date ,
        required : true
    },

    isVerfied : {
        type : Boolean ,
        required : true ,
        default : false
    },
    
    message : [MessageSchema]

    
})

const UserModel = (mongoose.models.User as mongoose.Model<User> || mongoose.model<User>('User' , UserSchema));
export default UserModel ;  