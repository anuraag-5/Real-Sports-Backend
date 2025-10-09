"use server"

import { storage, ID } from "./appwrite";
import prisma  from "store/client";

export const uploadFilesBulk = async (files: File[]) => {
    try {
        const createdImages: string[] = [];
        const results = await Promise.all(
            files.map(file =>
                storage.createFile({
                    bucketId: process.env.NEXT_PRIVATE_APPWRITE_BUCKET_ID || "",
                    fileId: ID.unique(),
                    file
                })
            )
        );

        createdImages.push(...results.map(r => r.$id));

        return {
            success: true,
            imagesId: createdImages
        }
    } catch {
        return {
            success: false,
            imagesId: null
        }
    }
}

export const uploadFile = async (imageId: string, ownerId: string, images: string[], name: string, pincode: number, city: string, state: string, address: string) => {
    try {
        await prisma.turfs.create({
            data: {
                ownerId,
                name,
                pincode,
                city,
                state,
                images: [],
                address
            }
        })
    } catch {
        
    }
}