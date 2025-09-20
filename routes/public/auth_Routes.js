import { Router } from "express";
import {registerPage, loginPage, postLogin, postRegister, testPage, logout} from "../../controllers/auth_Controller.js"

const routes = Router();

routes
    .route("/login")
    .get(loginPage)
    .post(postLogin)

routes
    .route("/register")
    .get(registerPage)
    .post(postRegister)

routes
    .route("/logout")
    .get(logout)



export default routes