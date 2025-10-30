import express from "express";
import { AsyncHandler } from "../utils/asynchandler.utils.js";
import { userController } from "../controller/user.controller.js";
import {auth} from "../middleware/auth.middleware.js";
const router = express.Router();


router.post("/create", AsyncHandler(userController.create))
router.post("/login", AsyncHandler(userController.login))
router.get("/check-token", AsyncHandler(auth),AsyncHandler(userController.checkToken));
export default router;