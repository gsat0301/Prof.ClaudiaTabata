import { Client, Account, Databases, Storage } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export { client };

// Database & Collection IDs (set these after creating in Appwrite dashboard)
export const DB_ID = process.env.NEXT_PUBLIC_APPWRITE_DB_ID!;
export const COLLECTIONS = {
  USERS: "users",
  COURSES: "courses",
  LESSONS: "lessons",
  POSTS: "blog_posts",
  ENROLLMENTS: "enrollments",
};
