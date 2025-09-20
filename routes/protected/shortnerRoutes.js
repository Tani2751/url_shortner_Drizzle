import { Router } from "express";
import { 
    deleteRecord,
    getListShortner, 
    handleEditRoute, 
    handleEditRoute_Post, 
    postShortnerController, 
    redirectShortner } from "../../controllers/postShortnerController.js";

const router = Router(); // need to create an instance of router 

router
    .route("/")
    .get(getListShortner)
    .post( postShortnerController);

router.get('/:code', redirectShortner);

router
    .route("/edit/:id")
    .get(handleEditRoute)
    .post(handleEditRoute_Post)

router
    .route('/delete/:id')
    .get(deleteRecord)


export default router