import jwt from 'jsonwebtoken'
import { db } from '../config/db.js';
import { sessionTable, user } from '../drizzle/schema.js';
import { eq } from 'drizzle-orm';
import { name } from 'ejs';
import { email } from 'zod';



// generate the token

// export function generateToken({id, name}){
//     return jwt.sign({id, name}, process.env.JWT_SECRET, {
//         expiresIn: "1h"
//     })
// }

export function createAccessToken({id, name, email, sessionId}) {
 return jwt.sign({id, name, email, sessionId}, process.env.JWT_SECRET, {
    expiresIn: '15min'
 })
};


export function createRefreshToken({sessionId}) {
 return jwt.sign({sessionId}, process.env.JWT_SECRET, {
    expiresIn: '7day'
 })
}



export function verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET)
};



export async function findSessionByID(sessionId) {
    const [data] = await db
        .select()
        .from(sessionTable)
        .where(eq(sessionTable.id, sessionId));

        return data;
};

export async function findUserById(userId) {
    const [data] = await db
        .select()
        .from(user)
        .where(eq(user.id, userId));

        return data;
}

export async function refreshTokens(Token) {
    try {
        const decodedToken = jwt.verify(Token, process.env.JWT_SECRET);
        console.log(decodedToken.sessionId, '60');
        
        const currentSession = await findSessionByID(decodedToken.sessionId)
        console.log(currentSession, '61');

        if (!currentSession || !currentSession.valid) {
            throw new Error("Invalid session");
        };

        const user = await findUserById(currentSession.userId);

        if (!user) throw new Error("Invalid user");
        
        const userInfo = {
            id: user.id,
            name: user.username,
            email: user.email,
            sessionId: currentSession.id
        }
        console.log(userInfo, '22');
        

        const newAccessToken = createAccessToken(userInfo);
        const newRefreshToken = createRefreshToken({sessionId: currentSession.id});

        return {
            newAccessToken, newRefreshToken, userInfo
        }
    } catch (error) {
        console.log(error.message);
        
    }
    return
}