import prisma from "../config/database.config";
import { UpdateProfileDto } from "../types/dto.types";
import { AppError } from "../utils/file-validator.util";

export class ProfileService {
  async getProfile(userId: string) {
    const profile = await prisma.user_profiles.findUnique({
      where: { user_id: userId },
    });

    if (!profile) {
      throw new AppError(404, "Profile not found");
    }

    return profile;
  }

  async updateProfile(userId: string, data: UpdateProfileDto) {
    const profile = await prisma.user_profiles.upsert({
      where: { user_id: userId },
      create: {
        user_id: userId,
        ...data,
      },
      update: {
        ...data,
      },
    });

    return profile;
  }
}

export default new ProfileService();
