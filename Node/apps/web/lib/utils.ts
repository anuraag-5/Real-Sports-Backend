import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const imageUrlGenerator = (fileId: string) => {
  return `https://fra.cloud.appwrite.io/v1/storage/buckets/${process.env.NEXT_PRIVATE_APPWRITE_BUCKET_ID!}/files/${fileId}/view?project=${process.env.NEXT_PRIVATE_APPWRITE_PROJECT_ID!}`;
}
