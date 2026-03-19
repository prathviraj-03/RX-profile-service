import { PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client, S3_BUCKET_NAME } from "../config/s3.config";

export class S3Service {
  private bucket: string;

  constructor() {
    if (!S3_BUCKET_NAME) {
      throw new Error("Missing required environment variable: S3_BUCKET_NAME");
    }
    this.bucket = S3_BUCKET_NAME;
  }

  async uploadFile(buffer: Buffer, key: string, mimeType: string): Promise<void> {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
    });

    await s3Client.send(command);
  }

  async getPresignedUrl(key: string, ttlSeconds = 900): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    return getSignedUrl(s3Client, command, { expiresIn: ttlSeconds });
  }
}

export default new S3Service();
