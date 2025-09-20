
import { checkUser, saveUser } from "../models/auth_model.js";
import argon2 from "argon2";
import { generateToken } from "../services/auth_services.js";
import { loginUserschema, registerUserschema } from "../validator/auth.validator.js";


export function registerPage(req, res) {
    return res.render('register', {
        user: res.locals.user || null,
        errors: req.flash("error"),
        success: req.flash("success")
        })
}

export async function postRegister(req, res) {
    const result = registerUserschema.safeParse(req.body);
    
        if (!result.success) {
            const error = result.error.issues[0].message;
            req.flash("error", error);
            res.redirect("/auth/register");
        } 

    const {username, email, password} = result.data;

    let exists = await checkUser('email', email);
    
    if (exists) {
        req.flash("error", "Account for this email ID already exist !")
        return res.redirect('/auth/register')
    }
    else {
        const hashPassword = await argon2.hash(password, {
            type: argon2.argon2id,
            timeCost: 3
        });
        saveUser(username, email, hashPassword)
        req.flash("success", "Account created successfully !")
        return res.redirect('/auth/register')
    }   
}


export function loginPage(req, res) {
    return res.render("login", {
        user: res.locals.user || null,
        errors: req.flash("error"),
        success: req.flash("success")
    })   
};


export async function postLogin(req, res) {
    const result = loginUserschema.safeParse(req.body);

    if (!result.success) {
        const error = result.error.issues[0].message;
        req.flash("error", error);
        res.redirect('/auth/login');
    }

    const {email, password} = result.data;  
             
    const user = await checkUser("email", email);
    
    if (!user) {
        req.flash("error", "email or password is invalid!");
        return res.redirect("/auth/login");
    }
    
    // plain text - hash DB password
    const isMatch = await argon2.verify(user.password, password || "wrong");

    if (!isMatch) {
        req.flash("error", "email or password is invalid!");
        return res.redirect("/auth/login");
    }
    
    const token = generateToken({
        id: user.id,
        name: user.username
    });
    res.cookie('access_token', token);
    return res.redirect("/shortner");
}



export function testPage(req, res) {    
    if(!req.user) return res.send('NOt logged in');
    return res.send(req.user.id, req.user.name)
}


export function logout(req, res) {
    res.clearCookie("access_token");
    req.flash("success", "Logged out successfully!");
    return res.redirect("/auth/login")
}





 

// cost factor = it's basically a setting that controls how slow the hashing function should be.

// the idea: hashinfg should be fast enough for a real user
// slow enough to make brute force attacks very expensive.


// the cost fctor is usually called  the rounds or work factor.
// it's written as an exponent of 2 ->  2^cost.
// higher cost = stronger protection but more cpu time.



// cost factor / rounds / - setting that control how slow hasing function should be 
// idea is haindh should be fast enoiugh for user// slow enougt to make brite force attack very expensive.

// it's written as an exonent of 2 - c^ cost - 2 ^ 10 - 1024 iteration of hash function.
// higher the cost - stringer proteaction - but more cpu time 



// in argon 2 instead of single numbers, it provide 3 parameters to tune the cost factor 

//  time cost - number of iteraetion
// memory cost = amount of ram used 
// parallelism - number of threads
