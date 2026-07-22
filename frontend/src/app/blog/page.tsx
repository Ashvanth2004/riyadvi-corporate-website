import { blogPosts } from '@/data/site';

export default function BlogPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Blog</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Insights for modern teams navigating product, design, and growth.</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[#f7d775]">{post.category}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
