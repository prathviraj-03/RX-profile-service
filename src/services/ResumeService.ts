import prisma from "../config/database.config";
import { resumeQueue } from "../config/queue.config";
import { S3Service } from "./S3Service";
import { validateResumeFile, AppError } from "../utils/file-validator.util";
import { buildS3Key } from "../utils/s3.util";
import { ResumeUploadResponseDto } from "../types/dto.types";
import { Prisma } from "@prisma/client";

const s3Service = new S3Service();

export class ResumeService {
  async uploadResume(userId: string, file: Express.Multer.File): Promise<ResumeUploadResponseDto> {
    if (!file || !file.buffer) {
      throw new AppError(400, "No file uploaded");
    }

    await validateResumeFile(file.buffer);

    const s3Key = buildS3Key(userId, file.originalname);
    await s3Service.uploadFile(file.buffer, s3Key, file.mimetype);

    const result = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const aggregate = await tx.resumes.aggregate({
        where: { user_id: userId },
        _max: {
          version_number: true,
        },
      });

      const nextVersion = (aggregate._max.version_number ?? 0) + 1;

      const created = await tx.resumes.create({
        data: {
          user_id: userId,
          version_number: nextVersion,
          s3_storage_path: s3Key,
          original_filename: file.originalname,
        },
      });

      return created;
    });

    await resumeQueue.add("resume.uploaded", {
      resumeId: result.resume_id,
      userId,
      s3Key,
    });

    return {
      resumeId: result.resume_id,
      versionNumber: result.version_number,
      originalFilename: result.original_filename,
      createdAt: result.created_at.toISOString(),
    };
  }

  async listResumes(userId: string) {
    return prisma.resumes.findMany({
      where: {
        user_id: userId,
        is_deleted: false,
      },
      orderBy: {
        version_number: "desc",
      },
    });
  }

  async getResumeById(userId: string, resumeId: string) {
    const resume = await prisma.resumes.findUnique({
      where: { resume_id: resumeId },
    });

    if (!resume || resume.user_id !== userId) {
      throw new AppError(404, "Resume not found");
    }

    return resume;
  }

  async getDownloadUrl(userId: string, resumeId: string) {
    const resume = await this.getResumeById(userId, resumeId);
    return s3Service.getPresignedUrl(resume.s3_storage_path, 900);
  }

  async softDeleteResume(userId: string, resumeId: string) {
    const resume = await this.getResumeById(userId, resumeId);

    if (resume.is_deleted) {
      return resume;
    }

    return prisma.resumes.update({
      where: { resume_id: resumeId },
      data: { is_deleted: true },
    });
  }
}

export default new ResumeService();
