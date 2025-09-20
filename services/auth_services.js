import jwt from 'jsonwebtoken'

// generate the token

export function generateToken({id, name}){
    return jwt.sign({id, name}, process.env.JWT_SECRET, {
        expiresIn: "1h"
    })
}


// verify the token

export function verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET)
};