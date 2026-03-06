
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, Search, Calendar, User, ArrowRight, ArrowLeft, Bell, TrendingUp, Building2, Home } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Complete Guide to Student Visa Application in France",
      excerpt: "Everything you need to know about applying for a student visa, required documents, and timeline.",
      category: "Visa & Legal",
      readTime: "8 min read",
      date: "Dec 15, 2024",
      author: "Marie Dubois",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d"
    },
    {
      id: 2,
      title: "Finding Affordable Student Housing in Paris",
      excerpt: "Tips for finding budget-friendly accommodation, from university dorms to shared apartments.",
      category: "Housing",
      readTime: "6 min read",
      date: "Dec 12, 2024",
      author: "Thomas Martin",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
    },
    {
      id: 3,
      title: "Banking in France: A Student's Guide",
      excerpt: "How to open a bank account, understand French banking, and manage your finances as a student.",
      category: "Finance",
      readTime: "5 min read",
      date: "Dec 10, 2024",
      author: "Sophie Leroy",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    },
    {
      id: 4,
      title: "Understanding French Healthcare System for Students",
      excerpt: "Navigate the French healthcare system, student insurance, and finding doctors near you.",
      category: "Healthcare",
      readTime: "7 min read",
      date: "Dec 8, 2024",
      author: "Dr. Jean Pierre",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b"
    },
    {
      id: 5,
      title: "Part-time Jobs for International Students in France",
      excerpt: "Legal requirements, best job opportunities, and how to balance work with studies.",
      category: "Employment",
      readTime: "6 min read",
      date: "Dec 5, 2024",
      author: "Claire Moreau",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    },
    {
      id: 6,
      title: "French Language Learning Tips for Students",
      excerpt: "Effective strategies to improve your French, free resources, and language exchange programs.",
      category: "Language",
      readTime: "5 min read",
      date: "Dec 3, 2024",
      author: "Pierre Dubois",
      image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-20">
      {/* Header with Back Button and Notification */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/home">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Bell className="h-6 w-6 text-gray-700" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-6 p-4">
        {/* Header */}
        <div className="text-center space-y-4 pt-6">
          <div className="flex justify-center">
            <BookOpen className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Student Life in France</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your comprehensive guide to navigating life as an international student in France. 
            From visa applications to finding housing, we've got you covered.
          </p>
        </div>

        {/* Search */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search articles..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Featured Article */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0 overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-48 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6 space-y-4">
              <Badge className="bg-blue-100 text-blue-800">{blogPosts[0].category}</Badge>
              <h2 className="text-2xl font-bold text-gray-900">{blogPosts[0].title}</h2>
              <p className="text-gray-600">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {blogPosts[0].author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {blogPosts[0].date}
                </div>
                <span>{blogPosts[0].readTime}</span>
              </div>
              <Link to={`/blog/${blogPosts[0].id}`}>
                <Button className="group">
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.slice(1).map((post) => (
            <Card key={post.id} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4 space-y-3">
                <Badge variant="outline" className="text-xs">
                  {post.category}
                </Badge>
                <h3 className="font-bold text-gray-900 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {post.author}
                  </div>
                  <span>{post.readTime}</span>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <Button variant="outline" size="sm" className="w-full group">
                    Read More
                    <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-6 text-center space-y-4">
            <h3 className="text-xl font-bold">Stay Updated</h3>
            <p className="text-blue-100">
              Get the latest tips and guides for international students in France delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-white/20">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex justify-around">
            <Link to="/home" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <Home className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Home</span>
            </Link>
            
            <Link to="/dashboard" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Rates</span>
            </Link>
            
            <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Payments</span>
            </Link>
            
            <Link to="/bank-comparison" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Banks</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
