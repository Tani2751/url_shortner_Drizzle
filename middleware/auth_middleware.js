import { verifyToken, refreshTokens } from "../services/auth_services.js";


// export function verifyAuthentication(req, res, next) {
    
//     
//     if (!token) {
//        return res.render('login', 
//         {
//             message:'not authenticated!',
//             // user: res.locals.user || null,
//             // errors: [],
//             // success: []
//         })   
//     }

//   
// }


export async function verifyAuthentication(req, res, next) {

    const accessToken = req.cookies.access_token;
    const refreshToken = req.cookies.refresh_token;

    req.user = null;

    if (!accessToken && !refreshToken) {
        return next()
    }

    if (accessToken) {
        const decoded = verifyToken(accessToken);
        console.log(decoded, '34');  
        req.user = decoded;
        return next();
    }

    if (refreshToken) {
        try {
        const {newAccessToken, newRefreshToken, userInfo} = await refreshTokens(refreshToken) ;
        
        console.log(userInfo);
        
        req.user = userInfo;

        const baseConfig = {httpOnly: true, secure: true};

        res.cookie("access_token", newAccessToken, {
            ...baseConfig,
            maxAge: 15 * 60 * 1000 // 15 minutes
        });

        res.cookie("refresh_token", newRefreshToken, {
            ...baseConfig,
             maxAge:  7 * 24 * 60 * 60 * 1000 // 7 days 
            // 7 day / 24 hours/ 60 minutes / 60 secounds / 1000 milisecounds
        });

        return next()
        } catch (error) {
            console.log(error.message);
        };
    };

    return next()
};