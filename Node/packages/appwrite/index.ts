import { Client, Account, Storage } from 'node-appwrite';

export const client = new Client();

client
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(process.env.APPWRITE_PROJECT_ID || "")
    .setSelfSigned(true);

    console.log(client);

export const account = new Account(client);
export const storage = new Storage(client);

export { ID } from 'node-appwrite';