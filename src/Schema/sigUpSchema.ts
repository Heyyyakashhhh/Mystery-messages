import {z} from 'zod'

export const usernameValidatin = z
.string()
.min(6, {message: 'Username must be at least 6 characters long'})
.max(20, {message: 'Username must be at most 20 characters long'})
.regex(/^[a-zA-Z0-9_]+$/, {message: 'Username can only contain letters, numbers, and underscores'})


export const signUpSchema = z.object ({
    usernmae : usernameValidatin,
    email  : z.string().email({message : 'Invalid email address'}), 
    password : z.string().min(8, {message: 'Password must be at least 8 characters long'}).max(20, {message: 'Password must be at most 20 characters long'})
             .max(20, {message: 'Password must be at most 20 characters long'})
             .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'})

})