"use server";

import { createAdminClient, DB_ID, COLLECTIONS } from "@/lib/appwrite-server";
import { ID, Query } from "node-appwrite";
import { revalidatePath } from "next/cache";

export type BlogPost = {
  $id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string;
  author: string;
  is_published: boolean;
  published_at: string;
  read_time_mins: number;
  $createdAt: string;
  $updatedAt: string;
};

// ─── READ ─────────────────────────────────────────────────────

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const { databases } = createAdminClient();
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.POSTS, [
      Query.orderDesc("$createdAt"),
      Query.limit(100),
    ]);
    return res.documents as unknown as BlogPost[];
  } catch (e) {
    console.error("getAllPosts:", e);
    return [];
  }
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  try {
    const { databases } = createAdminClient();
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.POSTS, [
      Query.equal("is_published", true),
      Query.orderDesc("published_at"),
      Query.limit(50),
    ]);
    return res.documents as unknown as BlogPost[];
  } catch (e) {
    console.error("getPublishedPosts:", e);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const { databases } = createAdminClient();
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.POSTS, [
      Query.equal("slug", slug),
      Query.limit(1),
    ]);
    if (res.documents.length === 0) return null;
    return res.documents[0] as unknown as BlogPost;
  } catch (e) {
    console.error("getPostBySlug:", e);
    return null;
  }
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  try {
    const { databases } = createAdminClient();
    const doc = await databases.getDocument(DB_ID, COLLECTIONS.POSTS, id);
    return doc as unknown as BlogPost;
  } catch (e) {
    console.error("getPostById:", e);
    return null;
  }
}

// ─── CREATE ───────────────────────────────────────────────────

export async function createPost(data: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string;
  author: string;
  is_published: boolean;
  read_time_mins: number;
}) {
  const { databases } = createAdminClient();
  const doc = await databases.createDocument(DB_ID, COLLECTIONS.POSTS, ID.unique(), {
    ...data,
    published_at: data.is_published ? new Date().toISOString() : null,
  });
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  return doc;
}

// ─── UPDATE ───────────────────────────────────────────────────

export async function updatePost(
  id: string,
  data: Partial<{
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    category: string;
    cover_image_url: string;
    author: string;
    is_published: boolean;
    read_time_mins: number;
  }>
) {
  const { databases } = createAdminClient();
  const doc = await databases.updateDocument(DB_ID, COLLECTIONS.POSTS, id, {
    ...data,
    ...(data.is_published !== undefined && data.is_published
      ? { published_at: new Date().toISOString() }
      : {}),
  });
  revalidatePath("/blog");
  revalidatePath(`/blog/${data.slug ?? ""}`);
  revalidatePath("/admin/blog");
  return doc;
}

// ─── DELETE ───────────────────────────────────────────────────

export async function deletePost(id: string) {
  const { databases } = createAdminClient();
  await databases.deleteDocument(DB_ID, COLLECTIONS.POSTS, id);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

// ─── SLUG GENERATOR ───────────────────────────────────────────

// Note: generateSlug is a pure sync utility — import from @/lib/utils instead
export async function generateSlug(title: string): Promise<string> {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
