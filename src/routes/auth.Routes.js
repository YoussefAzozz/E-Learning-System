import { Router } from "express";
import * as authController from "../Auth/auth.controller.js";
import { validationMethod } from "../validation/ValidationMethod.js";
import * as validators from "../validation/auth.validation.js";
import { auth } from "../middleware/Auth.Middleware.js";

const router = Router();

router.post("/signup",validationMethod(validators.signupSchema),authController.signup);
router.post("/login",validationMethod(validators.loginSchema),authController.login);
router.get("/verify/:userToken",authController.verifyEmail);
router.patch("/sendCode",auth,authController.sendCode);
router.put("/changePassword",validationMethod(validators.forgotPasswordSchema),auth,authController.changePassword);
router.post("/signupwithgmail",authController.signupgmail)

export default router;