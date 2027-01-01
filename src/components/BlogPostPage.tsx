import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Bookmark, Calendar, Clock, ExternalLink, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/data/blogPosts";
import { useSavedPosts } from "@/hooks/useSavedPosts";

const ReadingProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min((window.scrollY / height) * 100, 100) : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="fixed top-0 inset-x-0 z-[60] h-1" aria-hidden><div className="h-full bg-primary" style={{ width: `${progress}%` }} /></div>;
};

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const { savedPosts, toggle } = useSavedPosts();
  const post = blogPosts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="min-h-[60dvh] flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">This article doesn't exist.</p>
        <Button variant="outline" asChild><Link to="/blog">Back to Blog</Link></Button>
      </div>
    );
  }

  const saved = savedPosts.includes(post.id);
  const related = [...blogPosts.filter((p) => p.id > post.id), ...blogPosts.filter((p) => p.id < post.id)].slice(0, 2);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied");
      }
    } catch (error) {
      // Closing the share sheet is not a problem worth reporting.
      if ((error as Error).name !== "AbortError") toast.error("Couldn't share this article");
    }
  };

  return (
    <main className="min-h-dvh bg-gradient-to-br from-secondary via-background to-accent/30 pb-28 md:pb-16">
      <ReadingProgress />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 md:pt-8 space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" className="-ml-3 text-muted-foreground" asChild><Link to="/blog"><ArrowLeft className="h-4 w-4 mr-2" />Back to Blog</Link></Button>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={handleShare} aria-label="Share article"><Share2 className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" onClick={() => toggle(post.id)} aria-pressed={saved} aria-label={saved ? "Remove from saved articles" : "Save article"}>
              <Bookmark className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />
            </Button>
          </div>
        </div>

        <img src={post.image} alt="" className="w-full h-56 md:h-72 object-cover rounded-2xl shadow-lg" />

        <header className="space-y-3">
          <Badge className="bg-primary/10 hover:bg-primary/10 text-primary border-primary/20 font-medium">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">{post.title}</h1>
          <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />Updated {post.updated}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.readTime}</span>
          </div>
        </header>

        <Card className="shadow-sm">
          <CardContent className="p-5 sm:p-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-bold">{section.heading}</h2>
                {section.paragraphs.map((text) => <p key={text} className="leading-relaxed text-foreground/80">{text}</p>)}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 text-foreground/80 marker:text-primary">
                    {section.bullets.map((text) => <li key={text} className="leading-relaxed pl-1">{text}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <section className="rounded-xl bg-muted p-4 sm:p-5 space-y-3">
              <h2 className="font-semibold">Useful links</h2>
              <p className="text-sm text-muted-foreground">Rules and amounts change. Check here before you apply or pay.</p>
              <ul className="space-y-2">
                {post.links.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">{label}<ExternalLink className="h-3.5 w-3.5" /></a>
                  </li>
                ))}
              </ul>
            </section>
          </CardContent>
        </Card>

        <section className="space-y-4 pt-2">
          <h2 className="text-lg font-semibold">Keep Reading</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <Link to={`/blog/${item.id}`} key={item.id} className="group">
                <Card className="hover:shadow-lg transition-shadow">
                  <div className="flex gap-3 p-3">
                    <img src={item.image} alt="" loading="lazy" className="w-20 h-20 rounded-lg object-cover shrink-0" />
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.readTime}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default BlogPostPage;
