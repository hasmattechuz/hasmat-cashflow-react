import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { Calendar, User, ArrowRight, BookOpen, Clock, Search, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Blogs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBlogTab, setSelectedBlogTab] = useState("all");
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = 200;
      const currentScroll = categoryScrollRef.current.scrollLeft;
      const newScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      categoryScrollRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      });
    }
  };
  const blogPosts = [
    {
      id: 1,
      title: "The Ultimate Guide to Real Estate Market Analysis",
      excerpt: "Learn how to analyze real estate markets like a pro with our comprehensive guide covering demographics, economic indicators, and market trends.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "Market Analysis",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=300&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "5 Creative Financing Strategies for Real Estate Investors",
      excerpt: "Discover innovative financing methods that can help you acquire properties with less money down and better terms.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "6 min read",
      category: "Financing",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Tax Benefits Every Real Estate Investor Should Know",
      excerpt: "Maximize your investment returns by understanding the key tax advantages available to real estate investors.",
      author: "David Rodriguez",
      date: "March 10, 2024",
      readTime: "10 min read",
      category: "Tax Strategy",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Building Your First Real Estate Portfolio",
      excerpt: "Step-by-step guide to building a diversified real estate portfolio from scratch, including property selection and risk management.",
      author: "Lisa Thompson",
      date: "March 8, 2024",
      readTime: "12 min read",
      category: "Portfolio Building",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Commercial Real Estate vs Residential: Which is Right for You?",
      excerpt: "Compare the pros and cons of commercial and residential real estate investing to determine the best fit for your goals.",
      author: "Robert Kim",
      date: "March 5, 2024",
      readTime: "7 min read",
      category: "Investment Strategy",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&h=300&fit=crop"
    },
    {
      id: 6,
      title: "The Future of Real Estate: Emerging Trends to Watch",
      excerpt: "Stay ahead of the curve with insights into emerging trends that are shaping the future of real estate investing.",
      author: "Jennifer Park",
      date: "March 3, 2024",
      readTime: "9 min read",
      category: "Market Trends",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=500&h=300&fit=crop"
    }
  ];

  const categories = ["All", "Market Analysis", "Financing", "Tax Strategy", "Portfolio Building", "Investment Strategy", "Market Trends", "Property Management", "Legal", "Economics", "Technology", "International"];

  const filteredBlogs = blogPosts.filter(blog => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case "a-z":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return (
    <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header with Search and Sorting */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="flex items-center justify-between max-lg:flex-wrap max-lg:gap-2">
              <h1 className="text-lg font-medium text-black max-md:text-base">Blog Library</h1>
              
              <div className="flex items-center space-x-3 max-md:flex-col max-md:gap-2 max-md:w-full max-md:space-x-0">
                {/* Search Bar */}
                <div className="relative max-md:w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search blogs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64 h-8 max-md:w-full"
                  />
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center space-x-2 max-md:flex-col max-md:gap-1 max-md:w-full max-md:items-start [&_button]:max-md:w-full max-md:space-x-0">
                  <Label className="text-xs text-gray-600">Sort by</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-36 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="oldest">Oldest</SelectItem>
                      <SelectItem value="a-z">A–Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="relative flex items-center">
              {/* Left Arrow */}
              <button
                onClick={() => scrollCategories('left')}
                className="absolute left-0 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                style={{ transform: 'translateX(-50%)' }}
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>

              {/* Categories Container */}
              <div 
                ref={categoryScrollRef}
                className="flex gap-3 overflow-x-auto px-6" 
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none'
                }}
              >
                <style dangerouslySetInnerHTML={{
                  __html: `
                    .overflow-x-auto::-webkit-scrollbar {
                      display: none;
                    }
                  `
                }} />
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === selectedCategory ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1 rounded-full flex-shrink-0 text-xs ${
                      category === selectedCategory 
                        ? "bg-[hsl(var(--gold))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--gold-dark))]" 
                        : "border-gray-300 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => scrollCategories('right')}
                className="absolute right-0 z-10 p-1 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                style={{ transform: 'translateX(50%)' }}
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Blogs Grid */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            {/* Blog Tabs */}
            <div className="flex justify-between items-center mb-6 max-lg:mb-4">
              <h2 className="text-lg font-medium text-black max-md:text-base">Blog Content</h2>
              <div className="flex gap-6 max-lg:gap-4">
                <button
                  onClick={() => setSelectedBlogTab("all")}
                  className={`text-sm transition-colors ${
                    selectedBlogTab === "all"
                      ? "text-blue-500 font-medium"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  All Blogs
                </button>
                <button
                  onClick={() => setSelectedBlogTab("liked")}
                  className={`text-sm transition-colors ${
                    selectedBlogTab === "liked"
                      ? "text-[hsl(var(--gold))] font-medium"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Liked Blogs
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(selectedBlogTab === "all" ? sortedBlogs : [blogPosts[0]]).map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`}>
                  <Card className="shadow-sm border border-gray-200 hover:shadow-lg transition-shadow group cursor-pointer">
                    <div className="relative">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-40 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-2 left-2 bg-white/90 text-black text-xs">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <CardHeader className="pb-2 pt-3">
                      <CardTitle className="text-sm font-semibold leading-tight text-black line-clamp-2">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="pt-0 pb-3 space-y-2">
                      <p className="text-xs text-gray-600 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-xs text-gray-600">
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.readTime}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {post.date}
                          </div>
                        </div>
                        {/* Like Button */}
                        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                          <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Blogs;