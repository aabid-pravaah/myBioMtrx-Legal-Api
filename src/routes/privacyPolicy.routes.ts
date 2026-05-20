// src/ routes/ privacyPolicy.route.ts
import { Router } from "express";
import { PrivacyPolicyController } from "../controllers/privacyPolicy.controller";

const router = Router();

/**
 * @route   GET /api/privacy-policy
 * @desc    Get Privacy Policy
 * @access  Public
 */
router.get("/", PrivacyPolicyController.getPrivacyPolicy);

export default router;