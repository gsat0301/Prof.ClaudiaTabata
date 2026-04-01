import { NextRequest, NextResponse } from "next/server";
import { Client, Account, Users } from "node-appwrite";

const ENDPOINT   = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT  ?? "https://nyc.cloud.appwrite.io/v1";
const PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "";
const API_KEY    = process.env.APPWRITE_API_KEY                 ?? "";

/**
 * POST /api/auth/session
 * Body: { email: string; password: string }
 *
 * 1. Creates the Appwrite session server-side via node-appwrite Account SDK
 *    (server-to-server — no client platform whitelist applies).
 * 2. Looks up the user's labels via the Admin SDK to determine the role.
 * 3. Sets the session cookie on the HTTP response.
 * 4. Returns { ok, redirect, labels } to the client.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { email?: string; password?: string };
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "email y password son requeridos" },
        { status: 400 }
      );
    }

    // ── Step 1: Create session via Account SDK (no API key — acts as user) ──
    const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);
    const accountSdk = new Account(client);

    // node-appwrite v15+ uses object-style params
    let session;
    try {
      session = await accountSdk.createEmailPasswordSession({ email, password });
    } catch {
      // Fallback for older SDK versions that use positional params
      session = await (accountSdk as unknown as {
        createEmailPasswordSession(e: string, p: string): Promise<{ $id: string; userId: string; secret: string }>
      }).createEmailPasswordSession(email, password);
    }

    console.log("[session route] session created:", {
      id:     session.$id,
      userId: session.userId,
      secret: session.secret ? `${session.secret.slice(0, 8)}…` : "(empty)",
    });

    if (!session.userId) {
      throw new Error("Appwrite no devolvió un userId en la sesión");
    }

    // ── Step 2: Fetch user labels via Admin SDK ──────────────────────────────
    const adminClient = new Client()
      .setEndpoint(ENDPOINT)
      .setProject(PROJECT_ID)
      .setKey(API_KEY);
    const users = new Users(adminClient);

    let labels: string[] = [];
    try {
      const user = await users.get(session.userId);
      labels = user.labels ?? [];
      console.log("[session route] labels for", session.userId, ":", labels);
    } catch (labelErr) {
      console.error("[session route] could not fetch labels:", labelErr);
      // Non-fatal — default to student
    }

    const isAdmin = labels.includes("admin");
    const redirect = isAdmin ? "/admin" : "/dashboard";

    // ── Step 3: Build response with session cookie ───────────────────────────
    const res = NextResponse.json({
      ok:      true,
      userId:  session.userId,
      labels,
      redirect,
    });

    // Appwrite session cookie: a_session_{projectId}
    // The value is the session *secret* (the token Appwrite uses to authenticate)
    if (session.secret) {
      res.cookies.set(`a_session_${PROJECT_ID}`, session.secret, {
        httpOnly: true,
        secure:   process.env.NODE_ENV === "production",
        sameSite: "lax",
        path:     "/",
        maxAge:   60 * 60 * 24 * 365, // 1 year
      });
    }

    return res;
  } catch (err: unknown) {
    const e = err as { code?: number; message?: string };
    console.error("[/api/auth/session POST]", e);

    const status = e?.code === 401 ? 401 : e?.code === 429 ? 429 : 500;
    return NextResponse.json(
      { error: e?.message ?? "Error al crear sesión", code: e?.code },
      { status }
    );
  }
}

/**
 * DELETE /api/auth/session
 * Clears the session cookies (called from /logout).
 */
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(`a_session_${PROJECT_ID}`);
  res.cookies.delete(`a_session_${PROJECT_ID}_legacy`);
  return res;
}
