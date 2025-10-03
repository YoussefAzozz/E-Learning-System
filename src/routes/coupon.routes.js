
import { Router } from "express";
import { auth } from "../middleware/Auth.Middleware.js";
import { applyCopoun , createCoupon } from "../coupon/coupon.controller.js";
import { adminOrInstructorRole } from "../middleware/AuthorizeRole.js";

const router = Router();

router.post("/applyCoupon",auth,applyCopoun);
router.post("/createCoupon",auth,adminOrInstructorRole,createCoupon);

export default router;