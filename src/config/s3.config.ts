import { S3Client } from "@aws-sdk/client-s3";

const { AWS_REGION, S3_BUCKET_NAME } = process.env;

if (!AWS_REGION) {
  throw new Error("Missing required environment variable: AWS_REGION");
}

if (!S3_BUCKET_NAME) {
  throw new Error("Missing required environment variable: S3_BUCKET_NAME");
}

export const s3Client = new S3Client({ region: AWS_REGION });
export const S3_BUCKET = S3_BUCKET_NAME;
