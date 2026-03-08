import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, Search, ArrowRight, ArrowLeft, Bell, User, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts, blogCategories } from "@/data/blogPosts";

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-accent/30 pb-24">
      {/* Header */}
      <div className="bg-card/80 backdrop-blur-md shadow-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/home">
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Bell className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8 p-4">
        {/* Hero Header */}
        <div className="text-center space-y-4 pt-8 pb-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-2">
            <BookOpen className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground tracking-tight">
            Student Life in France
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Your comprehensive guide to navigating life as an international student in France.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="space-y-4">
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              className="pl-11 h-12 rounded-xl bg-card border-border shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {blogCategories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                className={`rounded-full text-xs transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card hover:bg-accent text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No articles found matching your search.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post, index) => (
              <Link to={`/blog/${post.id}`} key={post.id} className="group">
                <Card className="bg-card border-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Badge className="absolute top-3 left-3 bg-card/90 text-foreground text-[10px] font-medium backdrop-blur-sm border-0">
                      {post.category}
                    </Badge>
                  </div>
                  <CardContent className="p-4 space-y-3 flex flex-col flex-1">
                    <h3 className="font-semibold text-foreground line-clamp-2 min-h-[2.75rem] leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 min-h-[2.5rem] leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between text-xs text-muted-foreground border-t border-border/50">
                      <div className="flex items-center gap-1.5">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Newsletter CTA */}
        <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
          <CardContent className="p-8 text-center space-y-4 relative z-10">
            <h3 className="text-xl font-bold">Stay Updated</h3>
            <p className="text-primary-foreground/80 max-w-md mx-auto text-sm">
              Get the latest tips and guides for international students in France delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <Input
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 h-10"
              />
              <Button variant="secondary" size="sm" className="px-6 shrink-0">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BlogPage;
