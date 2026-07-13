import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { blog } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Blog",
  description: blog.lede,
};

export default function BlogPage() {
  const f = blog.featured;
  return (
    <PageShell>
      <PageHero eyebrow={blog.eyebrow} title={blog.title} lede={blog.lede} />

      {/* Featured */}
      <section className="container-page py-16 md:py-20">
        <a
          href="#"
          className="group card relative grid overflow-hidden lg:grid-cols-2"
        >
          <div className="relative min-h-[240px] overflow-hidden [background:linear-gradient(140deg,#1d4ed8,#0b1f4d_60%,#08080c)]">
            <div className="aurora absolute inset-0 opacity-60" aria-hidden />
            <div className="absolute left-6 top-6 rounded-full glass-strong px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-glow">
              Featured
            </div>
          </div>
          <div className="flex flex-col gap-4 p-7 md:p-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow">
              {f.tag}
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {f.title}
            </h2>
            <p className="max-w-[48ch] text-base leading-relaxed text-muted">
              {f.excerpt}
            </p>
            <div className="mt-auto flex items-center gap-3 pt-4 text-sm text-muted">
              <span className="text-foreground">{f.author}</span>
              <span>·</span>
              <span>{f.date}</span>
              <span>·</span>
              <span>{f.read} read</span>
              <ArrowUpRight className="ml-auto size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </a>
      </section>

      {/* Post grid */}
      <section className="container-page pb-24 md:pb-32">
        <Reveal className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blog.posts.map((post) => (
            <RevealItem key={post.title}>
              <a
                href="#"
                className="group card flex h-full flex-col gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-glow">
                  {post.tag}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted">
                  <span className="text-foreground/80">{post.author}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.read}</span>
                </div>
              </a>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </PageShell>
  );
}
