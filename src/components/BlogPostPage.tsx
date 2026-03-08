import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, User, Loader2, Clock, Share2, BookmarkPlus } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { toast } from "sonner";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-blog`;

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => String(p.id) === id);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!post) return;
    generateContent();
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const generateContent = async () => {
    if (!post) return;
    setIsLoading(true);
    setError(null);
    setContent("");

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ title: post.title, category: post.category }),
      });

      if (resp.status === 429) {
        toast.error("Rate limit exceeded. Please try again later.");
        throw new Error("Rate limit exceeded. Please try again later.");
      }
      if (resp.status === 402) {
        toast.error("Service temporarily unavailable. Please try again later.");
        throw new Error("Payment required.");
      }
      if (!resp.ok || !resp.body) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to generate content");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              accumulated += delta;
              setContent(accumulated);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e: any) {
      setError(e.message || "Failed to generate content");
    } finally {
      setIsLoading(false);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary to-background">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Blog post not found.</p>
          <Link to="/blog"><Button variant="outline">Back to Blog</Button></Link>
        </div>
      </div>
    );
  }

  // Get related posts (same category, different id)
  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-accent/30 pb-24">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-border">
        <div
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Header */}
      <div className="bg-card/80 backdrop-blur-md shadow-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/blog">
            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <BookmarkPlus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src={post.image} alt={post.title} className="w-full h-56 md:h-72 object-cover" />
        </div>

        {/* Article Meta */}
        <div className="space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 font-medium">
            {post.category}
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-1 border-t border-border">
            <div className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <Card className="border-border shadow-sm">
          <CardContent className="p-6 md:p-8">
            {isLoading && !content && (
              <div className="flex flex-col items-center gap-3 py-12 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm">Generating article content...</p>
              </div>
            )}
            {error && (
              <div className="text-center space-y-3 py-8">
                <p className="text-destructive text-sm">{error}</p>
                <Button variant="outline" size="sm" onClick={generateContent}>Try Again</Button>
              </div>
            )}
            {content && (
              <article className="prose prose-slate max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
              </article>
            )}
            {isLoading && content && (
              <div className="flex items-center gap-2 mt-6 text-muted-foreground text-sm">
                <Loader2 className="h-3 w-3 animate-spin" /> Writing...
              </div>
            )}
          </CardContent>
        </Card>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="text-lg font-semibold text-foreground">Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedPosts.map((related) => (
                <Link to={`/blog/${related.id}`} key={related.id} className="group">
                  <Card className="overflow-hidden border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                    <div className="flex gap-3 p-3">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="w-20 h-20 rounded-lg object-cover shrink-0"
                      />
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-medium text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                          {related.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">{related.readTime}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function renderMarkdown(md: string): string {
  return md
    .replace(/## (.+)/g, '<h2 class="text-xl font-bold mt-8 mb-3 text-foreground">$1</h2>')
    .replace(/### (.+)/g, '<h3 class="text-lg font-semibold mt-6 mb-2 text-foreground">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-muted-foreground leading-relaxed">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 list-decimal text-muted-foreground leading-relaxed">$2</li>')
    .replace(/\n{2,}/g, '</p><p class="mb-4 leading-relaxed">')
    .replace(/^/, '<p class="mb-4 leading-relaxed">')
    .replace(/$/, "</p>");
}

export default BlogPostPage;
