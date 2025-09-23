import express from 'express'
import path from 'path'
import cookieParser from 'cookie-parser';
import session from 'express-session';
import flash from 'connect-flash'
import  requestIp from 'request-ip';

import { verifyAuthentication } from './middleware/auth_middleware.js';

import authRoutes from './routes/public/auth_Routes.js'
import shortnerRoutes from "./routes/protected/shortnerRoutes.js"
import testRoute from "./routes/protected/testRoute.js"



// express instance
const app = express();

// middleware to convert url encoded form data into JS obj
app.use(express.urlencoded({ extended: true}));
// middleware to convert json form data into JS obj
app.use(express.json());
// middleware to server static files like stylesheet and images and fonts
app.use(express.static(path.join(import.meta.dirname, 'public')));

// cookie parser
app.use(cookieParser());

// setting up session store an manage middleware
app.use(session({
    secret: 'superkey',
    resave: false,
    saveUninitialized: false
}));

// middleware - connect-flash to show feedback message to user like error or success
// message on log in or registers
app.use(flash());

// middleware to get client ip
app.use(requestIp.mw())

// 🔹 Public routes (no authentication needed)
app.use('/auth', authRoutes);

// middleware to authenticate the jwt token 
app.use(verifyAuthentication);

// middleware for storing user payload data after verifying jwt token
// andthe flash messages in req locals obj
// to access the user data across multiple routs, middleware 
// espeacially in templates.

app.use((req, res, next) => {    
    res.locals.user = req.user || null;
    res.locals.errors = req.flash("error") || [];
    res.locals.success = req.flash("success") || [];
    return next();
})

// 🔹 Protected routes (authentication required)
app.use('/shortner', shortnerRoutes);
app.use("/testpage", testRoute)


// error handling invalid page request
app.use((req, res) => {
    return res.render('error404')
})

// template engine setup in express, ejs is selected as engine
app.set('view engine', 'ejs');
// set the folder from where template file should be taken by engine 
app.set('views', path.join(import.meta.dirname, 'views'))

// listen for req on port no on url localhost
app.listen(process.env.PORT, () => {
    console.log('server is running on http://localhost:3000');
})




// flash - is package that we use to store temporaray mesage in session
// commionly used in login/ register error mesage, form validation, ontime alerts



// zod is a validation library, that is used in node.js and also in react 
// to do validation of response body, query parameter and config.

// with zod, we can define the scheme and validation for data structure. like objects , array, string, number.
// it is super useful for when we want to gurrantee type safety and prevetnt 
// bad input fopr api and forms in our prorject. 

