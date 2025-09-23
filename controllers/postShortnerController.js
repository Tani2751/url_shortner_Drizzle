

import { eq } from "drizzle-orm";
import { deleteById, getLinkDataById, loadLinks, saveLinks, updatedShortcode } from "../models/shortnerModel.js";
import {db} from "../config/db.js"
import { shortlinks, user } from "../drizzle/schema.js";
import { shortnerScheme } from "../validator/shortner.validator.js";



export async function postShortnerController(req, res) {
    const userID = req.user.id;
    console.log(userID, '13');
    
    try {
        const link = await loadLinks(userID);    
        const validateData = shortnerScheme.safeParse(req.body);

        if (!validateData.success) {
            const error = validateData.error.issues[0].message;
            req.flash('error', error);
            return res.render('index', {
                errors: req.flash("error"),
                success: req.flash("success"),
                link,
                host: `${req.protocol}://${req.get('host')}`  
            });
        } 

        const {url, shortcode} = validateData.data;
        console.log(url, shortcode);

        const [result] = await db
                            .select()
                            .from(shortlinks)
                            .where(eq(shortlinks.shortCode, shortcode));

        if (result?.id) {
            req.flash("error", "shortcode already exist!")
            return res.render('index', {
                errors: req.flash("error"),
                success: req.flash("success"),
                link,
                host: `${req.protocol}://${req.get('host')}`  
            });
        } 
        else {     
            await saveLinks({url, shortcode, userID})
            const updatedLinks = await loadLinks(userID)
            req.flash("success", "Short URL created successfully!")
            return res.render('index', {
                errors: req.flash("error"),
                success: req.flash("success"),
                link: updatedLinks,
                host: req.get("host")
            })
        }
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


export async function getListShortner(req, res) {

    try {        
        const userID = req.user.id;
        if(!userID) return res.redirect("/auth/login");
        
        const link = await loadLinks(userID);
        res.render('index', 
            {
                user: res.locals.user || null,
                errors: req.flash("error"),
                success: req.flash("success"),
                link: link,
                host: `${req.protocol}://${req.get('host')}`,
                })
    } catch (error) {
        console.log(error);
    }
}


export async function redirectShortner(req, res) {
    try {        
        const {code} = req.params;       
        const [result] = await db.select().from(shortlinks).where(eq(shortlinks.shortCode, code))

        if (result?.id) {
           return res.redirect(result.url);
        }
           else {
            const allLinks = await loadLinks(req.user.id)
            return res.status(404).render("index", {
                message: "Shortcode not found",
                type: "error",
                link: allLinks,
                host: `${req.protocol}://${req.get('host')}`
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({success: false, message: 'server error'})
    }
};


export async function handleEditRoute(req, res) {
    
    const {id} = req.params;
    const result = await getLinkDataById(id)     
    return res.render("edit_link", {
        shortCode: result.shortCode || null,
        url: result.url || null,
        id: result.id
    }); 
}


export async function handleEditRoute_Post(req, res){
    const {id} = req.params;
    const validateData = shortnerScheme.safeParse(req.body);
    
    if(!validateData.success) {
        const error = validateData.error.issues[0].message;
        req.flash("error", error);
        return res.redirect(`/shortner/edit/${id}`)
    }

    const {url, shortcode} = validateData.data;

    const [result] = await db
            .select()
            .from(shortlinks)
            .where(eq(shortlinks.shortCode, shortcode));

    if (result) {
        req.flash('error', 'shortcode alredy taken !');
        return res.redirect(`/shortner/edit/${result.id}`);
    } else {
        console.log('shortcode updated');
        const result = await updatedShortcode(id, shortcode);
        console.log(result);
        req.flash('success', 'shortcode updated successfully!');
        return res.redirect('/shortner');
    }
};



export async function deleteRecord(req, res) {
    const {id} = req.params;
    await deleteById(id);
    req.flash('success', 'shortlink deleted successfully.')
    return res.redirect('/shortner')
};


