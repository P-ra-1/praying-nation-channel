import { supabase } from "../../../lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: article, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !article) {
    notFound();
  }

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <section className="bg-[#0B1E3D] text-white py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">

          <Link
            href="/articles"
            className="text-[#D4AF37] text-sm mb-6 inline-block"
          >
            ← Back to Articles
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-gray-300 text-sm">
            Published on{" "}
            {new Date(article.created_at).toLocaleDateString()}
          </p>

        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="px-6 py-20">

        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-10">

          {/* FEATURE IMAGE */}
          {article.image_url && (
            <div className="w-full h-[420px] rounded-xl overflow-hidden mb-10">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* ARTICLE BODY */}
          <article
            className="prose prose-lg max-w-none
            prose-headings:text-[#0B1E3D]
            prose-p:text-gray-700
            prose-a:text-[#D4AF37]"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* SHARE SECTION */}
          <div className="border-t mt-12 pt-8">

            <p className="font-semibold mb-3">
              Share this article
            </p>

            <div className="flex gap-4 text-sm">

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=https://yourdomain.com/articles/${article.slug}`}
                target="_blank"
                className="text-blue-600"
              >
                Facebook
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=https://yourdomain.com/articles/${article.slug}`}
                target="_blank"
                className="text-blue-400"
              >
                Twitter
              </a>

              <a
                href={`https://wa.me/?text=https://yourdomain.com/articles/${article.slug}`}
                target="_blank"
                className="text-green-600"
              >
                WhatsApp
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}