import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, User, Loader2 } from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "Complete Guide to Student Visa Application in France",
    excerpt: "Everything you need to know about applying for a student visa, required documents, and timeline.",
    category: "Visa & Legal",
    readTime: "8 min read",
    date: "Dec 15, 2024",
    author: "Marie Dubois",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
  },
  {
    id: "2",
    title: "Finding Affordable Student Housing in Paris",
    excerpt: "Tips for finding budget-friendly accommodation, from university dorms to shared apartments.",
    category: "Housing",
    readTime: "6 min read",
    date: "Dec 12, 2024",
    author: "Thomas Martin",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
  },
  {
    id: "3",
    title: "Banking in France: A Student's Guide",
    excerpt: "How to open a bank account, understand French banking, and manage your finances as a student.",
    category: "Finance",
    readTime: "5 min read",
    date: "Dec 10, 2024",
    author: "Sophie Leroy",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
  },
  {
    id: "4",
    title: "Understanding French Healthcare System for Students",
    excerpt: "Navigate the French healthcare system, student insurance, and finding doctors near you.",
    category: "Healthcare",
    readTime: "7 min read",
    date: "Dec 8, 2024",
    author: "Dr. Jean Pierre",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
  },
  {
    id: "5",
    title: "Part-time Jobs for International Students in France",
    excerpt: "Legal requirements, best job opportunities, and how to balance work with studies.",
    category: "Employment",
    readTime: "6 min read",
    date: "Dec 5, 2024",
    author: "Claire Moreau",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: "6",
    title: "French Language Learning Tips for Students",
    excerpt: "Effective strategies to improve your French, free resources, and language exchange programs.",
    category: "Language",
    readTime: "5 min read",
    date: "Dec 3, 2024",
    author: "Pierre Dubois",
    image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb",
  },
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-blog`;

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!post) return;
    generateContent();
  }, [id]);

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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Blog post not found.</p>
          <Link to="/blog"><Button variant="outline">Back to Blog</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-24">
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <Link to="/blog">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded-xl" />

        <div className="space-y-3">
          <Badge className="bg-blue-100 text-blue-800">{post.category}</Badge>
          <h1 className="text-3xl font-bold text-foreground">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1"><User className="h-4 w-4" />{post.author}</div>
            <div className="flex items-center gap-1"><Calendar className="h-4 w-4" />{post.date}</div>
            <span>{post.readTime}</span>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
          {isLoading && !content && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating article...
            </div>
          )}
          {error && (
            <div className="text-destructive space-y-2">
              <p>{error}</p>
              <Button variant="outline" size="sm" onClick={generateContent}>Try Again</Button>
            </div>
          )}
          {content && (
            <article className="prose prose-blue max-w-none">
              <div dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
            </article>
          )}
          {isLoading && content && (
            <div className="flex items-center gap-1 mt-4 text-muted-foreground text-sm">
              <Loader2 className="h-3 w-3 animate-spin" /> Writing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function renderMarkdown(md: string): string {
  return md
    .replace(/## (.+)/g, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>')
    .replace(/### (.+)/g, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 list-decimal">$2</li>')
    .replace(/\n{2,}/g, "</p><p class='mb-4'>")
    .replace(/^/, "<p class='mb-4'>")
    .replace(/$/, "</p>");
}

export default BlogPostPage;
