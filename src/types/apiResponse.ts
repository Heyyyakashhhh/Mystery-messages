import { Message } from '@/models/userModel';

export interface ApiResponse{
    success :boolean;
    message : string;
    AcceptMessaging? : boolean;
    messages : Array<Message>
}