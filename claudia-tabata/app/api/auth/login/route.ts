import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";

/**
 * POST /api/auth/login
 * Body: { userId: string }
 *
 * Called after the client-side Appwrite session is created.
 * Uses the Admin SDK to fetch the user's labels and returns
 * the correct redirect path based on their role.
 */
export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json() as { userId: string };
    if (!userId) {
      return NextResponse.json({ error: "userId required" }, { status: 400 });
    }

    const { users } = createAdminClient();
    const user = await users.get(userId);

    const isAdmin = user.labels?.includes("admin") ?? false;
    const redirect = isAdmin ? "/admin" : "/dashboard";

    return NextResponse.json({ redirect, labels: user.labels });
  } catch (err) {
    console.error("[/api/auth/login]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
