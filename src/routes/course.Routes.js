
import { Router } from "express";
import {auth} from "../middleware/Auth.Middleware.js";
import { adminOrInstructorRole } from "../middleware/AuthorizeRole.js";
import * as courseController from "../course/course.controller.js";
const router = Router();

router.post("/createCourse",auth,adminOrInstructorRole,courseController.createCourse);
router.get("/getAllCourses",auth,adminOrInstructorRole,courseController.getAllCourses);

export default router;