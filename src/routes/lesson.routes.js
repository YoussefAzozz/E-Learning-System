
import { Router } from "express";
import { auth } from "../middleware/Auth.Middleware.js";
import * as lessonController from "../course/lesson/lesson.controller.js";
import { adminOrInstructorRole, getCourse } from "../middleware/AuthorizeRole.js";
const router = Router();

router.post("/createlesson",auth,adminOrInstructorRole,getCourse,lessonController.createlesson);



export default router;