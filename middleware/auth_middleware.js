import { verifyToken } from "../services/auth_services.js";


export function verifyAuthentication(req, res, next) {
    
    const token = req.cookies.access_token;
    if (!token) {
       return res.render('login', 
        {
            message:'not authenticated!',
            // user: res.locals.user || null,
            // errors: [],
            // success: []
        })   
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        return next();
    } catch (error) {
        req.user = null;
        console.error("JWT verification failed:", error.message);
        return res.status(401).json({ message: "Invalid token" });
    }
}