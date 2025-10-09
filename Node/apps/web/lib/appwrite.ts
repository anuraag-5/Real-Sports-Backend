import { Client, Account, Storage } from 'node-appwrite';

export const client = new Client();

client
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(process.env.NEXT_PRIVATE_APPWRITE_PROJECT_ID || "");
    
export const account = new Account(client);
export const storage = new Storage(client);

export { ID } from 'node-appwrite';