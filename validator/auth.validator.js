
import z, { email, regex } from "zod";

export const loginUserschema = z.object({
    
    email: z
        .string()
        .email("Inavlid email"),
    
    password: z
        .string()
        .min(6, "Password must be at least 6 characters long")
        .max(100, "Password must be at most 100 characters long")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[@$%*&!#?]/, "Password must contain at least one number")
});


export const registerUserschema = loginUserschema.extend({
    username: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters long.")
        .max(40, "Name must at most 40 characters long.")
        .regex(/^[a-zA-Z0-9_]+$/, "User can only contain letters, numbers, and underscores")
})