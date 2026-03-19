export interface UpdateProfileDto {
  full_name?: string;
  phone_number?: string;
  linkedin_url?: string;
  portfolio_url?: string;
}

export interface ResumeUploadResponseDto {
  resumeId: string;
  versionNumber: number;
  originalFilename: string;
  createdAt: string; // ISO timestamp
}
