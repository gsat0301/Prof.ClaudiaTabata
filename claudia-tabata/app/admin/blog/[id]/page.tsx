import { getPostById } from "@/lib/actions/blog";
import BlogEditor from "@/components/admin/BlogEditor";
import { notFound } from "next/navigation";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();
  return <BlogEditor post={post} />;
}
