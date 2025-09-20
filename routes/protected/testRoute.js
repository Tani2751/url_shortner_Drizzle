import { Router } from "express";
import { testPage} from "../../controllers/auth_Controller.js"

const routes = Router();
routes
    .route("/me")
    .get(testPage)

export default routes