import "./env.js";
import { S3Client } from "@aws-sdk/client-s3";

const AWS_REGION = process.env.AWS_REGION;
const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME;

if (!AWS_REGION) {
  throw new Error("Missing required environment variable: AWS_REGION");
}

if (!S3_BUCKET_NAME) {
  throw new Error("Missing required environment variable: S3_BUCKET_NAME");
}

export const s3Client = new S3Client({ region: AWS_REGION });
export { S3_BUCKET_NAME };
