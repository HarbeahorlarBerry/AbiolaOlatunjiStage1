import express from "express";
import {
  createProfile,
  getProfileById,
  getAllProfiles,
  deleteProfile
} from "../controllers/profileController.js";

const router = express.Router();

router.post("/", createProfile);
router.get("/:id", getProfileById);
router.get("/", getAllProfiles); // 🔥 MUST EXIST
router.delete("/:id", deleteProfile);

export default router;