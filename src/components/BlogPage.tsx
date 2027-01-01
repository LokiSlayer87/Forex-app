import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Clock, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import PageShell from "@/components/layout/PageShell";
import { blogCategories, blogPosts } from "@/data/blogPosts";
import { useSavedPosts } from "@/hooks/useSavedPosts";

const SAVED = "Saved";

const BlogPage = () => {
  const { savedPosts, signedIn } = useSavedPosts();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const query = searchQuery.trim().toLowerCase();

  const filteredPosts = blogPosts.filter((post) => {
    const text = [post.title, post.excerpt, ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])].join(" ").toLowerCase();
    const inCategory = activeCategory === "All" || (activeCategory === SAVED ? savedPosts.includes(post.id) : post.category === activeCategory);
    return inCategory && text.includes(query);
  });

  return (
    <PageShell title="Student Life in France" description="Practical guides to visas, housing, money and daily life as an international student.">
      <div className="flex flex-col gap-4">
        <div className="relative max-w-lg">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input type="search" aria-label="Search articles" placeholder="Search articles..." className="pl-11 h-12 rounded-xl bg-card shadow-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1">
          {[...blogCategories, ...(signedIn ? [SAVED] : [])].map((category) => (
            <Button key={category} variant={activeCategory === category ? "default" : "outline"} size="sm" aria-pressed={activeCategory === category} className="rounded-full shrink-0" onClick={() => setActiveCategory(category)}>
              {category === SAVED && <Bookmark className="h-3.5 w-3.5 mr-1.5" />}{category}
            </Button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="text-center py-16 text-muted-foreground">
          {activeCategory === SAVED && !query ? "Articles you save show up here." : "No articles found matching your search."}
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group">
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={post.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <Badge className="absolute top-3 left-3 bg-card/90 hover:bg-card/90 text-foreground font-medium border-0">{post.category}</Badge>
                </div>
                <CardContent className="p-4 flex flex-col flex-1 gap-2">
                  <h2 className="font-semibold leading-snug group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
                  <p className="mt-auto pt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />{post.readTime}
                    {savedPosts.includes(post.id) && <Bookmark className="h-3.5 w-3.5 ml-auto fill-primary text-primary" aria-label="Saved" />}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default BlogPage;
