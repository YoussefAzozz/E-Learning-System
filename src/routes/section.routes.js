
import { Router } from "express";
import { auth } from "../middleware/Auth.Middleware.js";
import * as sectionController from "../course/section/section.controller.js";
import { getCourse } from "../middleware/AuthorizeRole.js";
const router = Router();

router.post("/createSection",auth,getCourse,sectionController.createSection);



export default router;