// ============================================================
// SCRIPT DE SETUP — Crea todas las colecciones en Appwrite
// Úsalo UNA VEZ: node scripts/setup-appwrite.mjs
//
// ANTES DE CORRERLO:
//  1. Ve a Appwrite Console → Settings → API Keys
//  2. Crea una clave con scopes:
//     databases.write, collections.write, attributes.write, indexes.write, users.read
//  3. Pega la clave en APPWRITE_API_KEY abajo
// ============================================================
import { Client, Databases, Permission, Role } from "node-appwrite";

// ─── CONFIGURACIÓN ────────────────────────────────────────────
const ENDPOINT   = "https://nyc.cloud.appwrite.io/v1";
const PROJECT_ID = "69cac5db000f34e51f81";
const API_KEY    = process.env.APPWRITE_API_KEY || "PEGA_TU_API_KEY_AQUI";
const DB_ID      = process.env.NEXT_PUBLIC_APPWRITE_DB_ID || "claudia-tabata-db";
// ──────────────────────────────────────────────────────────────


const client = new Client()
  .setEndpoint(ENDPOINT)
  .setProject(PROJECT_ID)
  .setKey(API_KEY);

const db = new Databases(client);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Permisos reutilizables
const publicRead = [Permission.read(Role.any())];
const authRead = [Permission.read(Role.users())];
const authWrite = [Permission.read(Role.users()), Permission.write(Role.users())];

// ─── HELPER: crea attr con retry si Appwrite devuelve 409 ────
async function safeCreate(fn, label) {
  try {
    await fn();
    console.log(`  ✅ ${label}`);
  } catch (e) {
    if (e.code === 409) {
      console.log(`  ⏩ ${label} (ya existe)`);
    } else {
      console.error(`  ❌ ${label}:`, e.message);
    }
  }
  await wait(300); // Appwrite necesita tiempo entre atributos
}

// ─── DATABASE ─────────────────────────────────────────────────
async function createDatabase() {
  await safeCreate(
    () => db.create(DB_ID, "ClaudiaTabata DB"),
    "Database: claudia-tabata-db"
  );
}

// ─── COLLECTION: courses ──────────────────────────────────────
async function createCourses() {
  await safeCreate(
    () => db.createCollection(DB_ID, "courses", "Cursos", publicRead),
    "Collection: courses"
  );
  await wait(500);

  const attrs = [
    () => db.createStringAttribute(DB_ID, "courses", "title", 255, true),
    () => db.createStringAttribute(DB_ID, "courses", "slug", 255, true),
    () => db.createStringAttribute(DB_ID, "courses", "description", 2000, true),
    () => db.createStringAttribute(DB_ID, "courses", "content", 50000, false),
    () => db.createStringAttribute(DB_ID, "courses", "thumbnail_url", 512, false),
    () => db.createStringAttribute(DB_ID, "courses", "level", 50, false, "Principiante"),
    () => db.createStringAttribute(DB_ID, "courses", "duration", 50, false),
    () => db.createIntegerAttribute(DB_ID, "courses", "lessons_count", false, 0),
    () => db.createBooleanAttribute(DB_ID, "courses", "is_published", false, false),
    () => db.createDatetimeAttribute(DB_ID, "courses", "published_at", false),
  ];
  for (const fn of attrs) await safeCreate(fn, "  attr");

  await wait(1000);
  await safeCreate(
    () => db.createIndex(DB_ID, "courses", "slug_unique", "unique", ["slug"]),
    "Index: courses.slug"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "courses", "published_idx", "key", ["is_published"]),
    "Index: courses.is_published"
  );
}

// ─── COLLECTION: lessons ──────────────────────────────────────
async function createLessons() {
  await safeCreate(
    () => db.createCollection(DB_ID, "lessons", "Lecciones", authRead),
    "Collection: lessons"
  );
  await wait(500);

  const attrs = [
    () => db.createStringAttribute(DB_ID, "lessons", "course_id", 36, true),
    () => db.createStringAttribute(DB_ID, "lessons", "title", 255, true),
    () => db.createStringAttribute(DB_ID, "lessons", "description", 1000, false),
    () => db.createStringAttribute(DB_ID, "lessons", "video_id", 255, false),
    () => db.createStringAttribute(DB_ID, "lessons", "content", 50000, false),
    () => db.createIntegerAttribute(DB_ID, "lessons", "order_index", false, 0),
    () => db.createIntegerAttribute(DB_ID, "lessons", "duration_mins", false, 0),
    () => db.createBooleanAttribute(DB_ID, "lessons", "is_free", false, false),
    () => db.createStringAttribute(DB_ID, "lessons", "attachments", 5000, false),
  ];
  for (const fn of attrs) await safeCreate(fn, "  attr");

  await wait(1000);
  await safeCreate(
    () => db.createIndex(DB_ID, "lessons", "course_idx", "key", ["course_id"]),
    "Index: lessons.course_id"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "lessons", "order_idx", "key", ["course_id", "order_index"]),
    "Index: lessons.order"
  );
}

// ─── COLLECTION: blog_posts ───────────────────────────────────
async function createBlogPosts() {
  await safeCreate(
    () => db.createCollection(DB_ID, "blog_posts", "Blog Posts", publicRead),
    "Collection: blog_posts"
  );
  await wait(500);

  const attrs = [
    () => db.createStringAttribute(DB_ID, "blog_posts", "title", 255, true),
    () => db.createStringAttribute(DB_ID, "blog_posts", "slug", 255, true),
    () => db.createStringAttribute(DB_ID, "blog_posts", "excerpt", 500, false),
    () => db.createStringAttribute(DB_ID, "blog_posts", "content", 100000, true),
    () => db.createStringAttribute(DB_ID, "blog_posts", "category", 100, false, "General"),
    () => db.createStringAttribute(DB_ID, "blog_posts", "cover_image_url", 512, false),
    () => db.createStringAttribute(DB_ID, "blog_posts", "author", 100, false, "Claudia Tabata"),
    () => db.createBooleanAttribute(DB_ID, "blog_posts", "is_published", false, false),
    () => db.createDatetimeAttribute(DB_ID, "blog_posts", "published_at", false),
    () => db.createIntegerAttribute(DB_ID, "blog_posts", "read_time_mins", false, 5),
  ];
  for (const fn of attrs) await safeCreate(fn, "  attr");

  await wait(1000);
  await safeCreate(
    () => db.createIndex(DB_ID, "blog_posts", "slug_unique", "unique", ["slug"]),
    "Index: blog_posts.slug"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "blog_posts", "published_idx", "key", ["is_published"]),
    "Index: blog_posts.is_published"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "blog_posts", "category_idx", "key", ["category"]),
    "Index: blog_posts.category"
  );
}

// ─── COLLECTION: enrollments ──────────────────────────────────
async function createEnrollments() {
  await safeCreate(
    () => db.createCollection(DB_ID, "enrollments", "Inscripciones", authWrite),
    "Collection: enrollments"
  );
  await wait(500);

  const attrs = [
    () => db.createStringAttribute(DB_ID, "enrollments", "user_id", 36, true),
    () => db.createStringAttribute(DB_ID, "enrollments", "course_id", 36, true),
    () => db.createStringAttribute(DB_ID, "enrollments", "user_email", 255, false),
    () => db.createStringAttribute(DB_ID, "enrollments", "user_name", 255, false),
    () => db.createStringAttribute(DB_ID, "enrollments", "course_title", 255, false),
    () => db.createBooleanAttribute(DB_ID, "enrollments", "is_active", false, true),
    () => db.createFloatAttribute(DB_ID, "enrollments", "progress", false, 0),
    () => db.createDatetimeAttribute(DB_ID, "enrollments", "enrolled_at", false),
  ];
  for (const fn of attrs) await safeCreate(fn, "  attr");

  await wait(1000);
  await safeCreate(
    () => db.createIndex(DB_ID, "enrollments", "user_course_idx", "key", ["user_id", "course_id"]),
    "Index: enrollments.user_course"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "enrollments", "user_idx", "key", ["user_id"]),
    "Index: enrollments.user_id"
  );
  await safeCreate(
    () => db.createIndex(DB_ID, "enrollments", "course_idx", "key", ["course_id"]),
    "Index: enrollments.course_id"
  );
}

// ─── COLLECTION: user_profiles ───────────────────────────────
async function createUserProfiles() {
  await safeCreate(
    () => db.createCollection(DB_ID, "user_profiles", "Perfiles de Usuario", authWrite),
    "Collection: user_profiles"
  );
  await wait(500);

  const attrs = [
    () => db.createStringAttribute(DB_ID, "user_profiles", "user_id", 36, true),
    () => db.createStringAttribute(DB_ID, "user_profiles", "display_name", 255, false),
    () => db.createStringAttribute(DB_ID, "user_profiles", "email", 255, false),
    () => db.createStringAttribute(DB_ID, "user_profiles", "phone", 50, false),
    () => db.createStringAttribute(DB_ID, "user_profiles", "admin_notes", 2000, false),
    () => db.createBooleanAttribute(DB_ID, "user_profiles", "is_active", false, true),
    () => db.createDatetimeAttribute(DB_ID, "user_profiles", "created_at", false),
  ];
  for (const fn of attrs) await safeCreate(fn, "  attr");

  await wait(1000);
  await safeCreate(
    () => db.createIndex(DB_ID, "user_profiles", "user_id_unique", "unique", ["user_id"]),
    "Index: user_profiles.user_id"
  );
}

// ─── MAIN ─────────────────────────────────────────────────────
async function main() {
  console.log("🚀 Iniciando setup de Appwrite para ClaudiaTabata...\n");

  if (API_KEY === "PEGA_TU_API_KEY_AQUI") {
    console.error("❌ ERROR: Agrega tu API Key antes de correr este script.");
    console.error("   Ve a: Appwrite Console → Settings → API Keys → Crear clave\n");
    process.exit(1);
  }

  await createDatabase();
  console.log("\n📚 Creando colecciones...\n");
  await createCourses();
  await createLessons();
  await createBlogPosts();
  await createEnrollments();
  await createUserProfiles();

  console.log("\n🎉 ¡Setup completado! Tus colecciones están listas en Appwrite.");
  console.log(`   Dashboard: https://cloud.appwrite.io/console/project-${PROJECT_ID}/databases`);
}

main().catch((e) => {
  console.error("❌ Error fatal:", e.message);
  process.exit(1);
});
