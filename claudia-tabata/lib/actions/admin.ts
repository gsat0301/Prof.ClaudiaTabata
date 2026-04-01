"use server";

import { createAdminClient, DB_ID, COLLECTIONS } from "@/lib/appwrite-server";
import { Query } from "node-appwrite";

// ─── DASHBOARD STATS ──────────────────────────────────────────

export async function getDashboardStats() {
  try {
    const { databases, users } = createAdminClient();

    const [coursesRes, postsRes, enrollmentsRes, usersRes] = await Promise.all([
      databases.listDocuments(DB_ID, COLLECTIONS.COURSES, [Query.limit(1)]),
      databases.listDocuments(DB_ID, COLLECTIONS.POSTS, [Query.limit(1)]),
      databases.listDocuments(DB_ID, COLLECTIONS.ENROLLMENTS, [Query.limit(1)]),
      users.list([Query.limit(1)]),
    ]);

    return {
      totalCourses: coursesRes.total,
      totalPosts: postsRes.total,
      totalEnrollments: enrollmentsRes.total,
      totalUsers: usersRes.total,
    };
  } catch (e) {
    console.error("getDashboardStats:", e);
    return { totalCourses: 0, totalPosts: 0, totalEnrollments: 0, totalUsers: 0 };
  }
}

// ─── STUDENTS (Appwrite Users list) ───────────────────────────

export async function getStudents() {
  try {
    const { users, databases } = createAdminClient();
    const usersRes = await users.list([Query.orderDesc("$createdAt"), Query.limit(100)]);

    // Fetch enrollments to show per-user
    const enrollmentsRes = await databases.listDocuments(DB_ID, COLLECTIONS.ENROLLMENTS, [
      Query.limit(200),
    ]);

    const enrollmentsByUser: Record<string, number> = {};
    for (const e of enrollmentsRes.documents) {
      const uid = (e as unknown as { user_id: string }).user_id;
      enrollmentsByUser[uid] = (enrollmentsByUser[uid] ?? 0) + 1;
    }

    return usersRes.users.map((u) => ({
      id: u.$id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      status: u.status,
      emailVerification: u.emailVerification,
      createdAt: u.$createdAt,
      labels: u.labels,
      courses: enrollmentsByUser[u.$id] ?? 0,
    }));
  } catch (e) {
    console.error("getStudents:", e);
    return [];
  }
}

// ─── ENROLLMENTS ──────────────────────────────────────────────

export async function getEnrollments() {
  try {
    const { databases } = createAdminClient();
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.ENROLLMENTS, [
      Query.orderDesc("$createdAt"),
      Query.limit(200),
    ]);
    return res.documents;
  } catch (e) {
    console.error("getEnrollments:", e);
    return [];
  }
}

// ─── COURSES ──────────────────────────────────────────────────

export async function getCourses() {
  try {
    const { databases } = createAdminClient();
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.COURSES, [
      Query.orderDesc("$createdAt"),
      Query.limit(50),
    ]);
    return res.documents;
  } catch (e) {
    console.error("getCourses:", e);
    return [];
  }
}

// ─── ENROLL USER IN COURSE ───────────────────────────────────

export async function enrollUser(userId: string, courseId: string, userEmail: string, courseName: string) {
  const { databases } = createAdminClient();
  const { ID } = await import("node-appwrite");
  return databases.createDocument(DB_ID, COLLECTIONS.ENROLLMENTS, ID.unique(), {
    user_id: userId,
    course_id: courseId,
    user_email: userEmail,
    course_title: courseName,
    is_active: true,
    progress: 0,
    enrolled_at: new Date().toISOString(),
  });
}

// ─── ADD ADMIN LABEL TO USER ─────────────────────────────────

export async function grantAdminLabel(userId: string) {
  const { users } = createAdminClient();
  return users.updateLabels(userId, ["admin"]);
}
