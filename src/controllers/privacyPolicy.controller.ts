// src/controllers/privacyPolicy.controller.ts
import { Request, Response, NextFunction } from "express";
import { LegalContentModel } from "../models/legalContent.model";
import { apiResponse } from "../utils/apiResponse";

export class PrivacyPolicyController {
  /**
   * @route   GET /api/privacy-policy
   * @desc    Fetch Privacy Policy from Firestore
   * @access  Public
   */
  static async getPrivacyPolicy(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const privacyPolicy = await LegalContentModel.getPrivacyPolicy();

      if (!privacyPolicy) {
        res.status(404).json(
          apiResponse(false, "Privacy Policy not found", null, 404)
        );
        return;
      }

      res.status(200).json(
        apiResponse(true, "Privacy Policy fetched successfully", privacyPolicy)
      );
    } catch (error) {
      next(error);
    }
  }
}