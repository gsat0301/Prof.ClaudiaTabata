import { Client, Databases, Users } from "node-appwrite";

// Server-side Appwrite client — NEVER expose APPWRITE_API_KEY to the frontend
export const createAdminClient = () => {
  const client = new Client()
    .setEndpoint(
      process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://nyc.cloud.appwrite.io/v1"
    )
    .setProject(
      process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "69cac5db000f34e51f81"
    )
    .setKey(process.env.APPWRITE_API_KEY!);

  return {
    databases: new Databases(client),
    users:     new Users(client),
  };
};

// Use env var first, fall back to the literal ID
export const DB_ID = process.env.NEXT_PUBLIC_APPWRITE_DB_ID ?? "69cac64100271f508146";

export const COLLECTIONS = {
  COURSES:      "courses",
  LESSONS:      "lessons",
  POSTS:        "blog_posts",
  ENROLLMENTS:  "enrollments",
  PROFILES:     "user_profiles",
};
