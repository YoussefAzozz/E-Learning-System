
import { Router } from "express";
import { auth } from "../middleware/Auth.Middleware.js";
import * as cartController from "../cart/cart.controller.js";

const router = Router();

router.post("/addCourseToCart",auth,cartController.addCourseToCart);
router.get("/showMyCart",auth,cartController.showMyCart);

export default router;