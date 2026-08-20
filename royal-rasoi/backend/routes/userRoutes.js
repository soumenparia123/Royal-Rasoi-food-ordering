import express from "express";
import { getUsers, updateUser, deleteUser, getAdminStats } from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getUsers);
router.get("/admin/stats", protect, admin, getAdminStats);
router.put("/:id", protect, admin, updateUser);
router.delete("/:id", protect, admin, deleteUser);

export default router;
