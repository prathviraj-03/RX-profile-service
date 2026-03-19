import { Request, Response, NextFunction } from "express";
import { ProfileService } from "../services/ProfileService";

const profileService = new ProfileService();

export class ProfileController {
  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;
      const profile = await profileService.getProfile(userId ?? "");
      return res.status(200).json(profile);
    } catch (error) {
      return next(error);
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;
      const updated = await profileService.updateProfile(userId ?? "", req.body);
      return res.status(200).json(updated);
    } catch (error) {
      return next(error);
    }
  }
}

export default new ProfileController();
