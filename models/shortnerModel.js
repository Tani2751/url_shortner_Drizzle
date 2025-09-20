
import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { shortlinks, user } from "../drizzle/schema.js";


export async function loadLinks(userid) {
    try {        
        const data = await db.select().from(shortlinks).where(eq(shortlinks.userId, userid));
        return data;
    } catch (error) {
        console.log(error)
    }
};


export async function saveLinks({url, shortcode, userID}) {
    try {
        await db.insert(shortlinks).values({
            shortCode: shortcode,
            url: url,
            userId: userID
        })
    } catch (error) {
        console.log(error)
    }
}


export async function getLinkDataById(id) {
    try {
        const [data] = await db.select().from(shortlinks).where(eq(shortlinks.id, id));
        return data;
    } catch (error) {
        console.log(error);
    }
}


export async function updatedShortcode(id, updated_shortCode) { 
    try {
      const data =   await db
            .update(shortlinks)
            .set({shortCode: updated_shortCode})
            .where(eq(shortlinks.id, id))

        return data;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteById(id) {
    const data = await db.delete(shortlinks).where(eq(shortlinks.id, id));
    console.log(data);
    return data;
}