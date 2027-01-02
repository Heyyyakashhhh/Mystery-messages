import VerificationEmail from "../../email/varificationEmail";
import { resend } from "@/lib/resend";
import { ApiResponse } from "@/types/apiResponse";


export async function SendEmialVarification (
    email :string,
    username :string,
    varificationCode : string
): Promise<ApiResponse>{
    try{

  await  resend.emails.send({
  from: 'you@example.com',
  to: email,
  subject: 'Email Verification for Mystery Messages',
  react: VerificationEmail({ username: username, otp: varificationCode }),
});

        return {success : true , message : "Email sent successfully" , messages : []}

    }catch(err){
        console.log("Email sending failed " , err)
        return {
            success : false,
            message : "Email sending failed",
            messages : []}
        
    }
}