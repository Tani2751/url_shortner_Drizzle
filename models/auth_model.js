import { eq } from "drizzle-orm"
import { db } from "../config/db.js"
import { sessionTable, user } from "../drizzle/schema.js"


// module to save new registered user into db
export async function saveUser(username, email, hashPassword) {
    await db.insert(user).values(
        {
            username: username,
            email: email,
            password: hashPassword
        }
    )
}

// check whether an user already exist in DB 

// value can be username, email and password

export async function checkUser(_column, value) {
   const [result] =  await db
    .select()
    .from(user)
    .where(eq(user[_column], value));    
    return result
}



// to insert the data into db usiing drizzle code
// which allow uas to js ts code .

// await db.insert(tableName).values([{},{}])


export async function createSession({userId, ip, userAgent}) {
    const [data] = await db.insert(sessionTable).values({
        userId,
        ip,
        userAgent
    }).$returningId();
    return data;
}





