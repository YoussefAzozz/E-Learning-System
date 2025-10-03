import { Router } from "express";
import { auth } from "../middleware/Auth.Middleware.js";
import * as userController from "../user/user.controller.js"
import { uploadFile, validFileExtensions } from "../multer/multer.js";
import { adminOrInstructorRole } from "../middleware/AuthorizeRole.js";
const router = Router();

router.get("/getAllUsers",auth,adminOrInstructorRole,userController.getAllUsers);
router.patch("/profileImage",auth,uploadFile(validFileExtensions['image']).single("image"),userController.profileImage)
router.delete("/deleteUser/:userId",auth,userController.deleteUser);
router.put("/updateUser",auth,userController.updateUser);
export default router;