import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { Play, Search, Clock, Star, Heart, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Videos = () => {
  const [selectedCategory, setSelectedCategory] = useState("Category one");
  const [selectedSubCategory, setSelectedSubCategory] = useState("Sub category one");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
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

  const videos = [
    {
      id: 1,
      title: "Real Estate Investment Fundamentals",
      description: "Learn the basics of real estate investing including key metrics and analysis techniques.",
      category: "Category one",
      subCategory: "Sub category one",
      duration: "25:30",
      accessType: "Public",
      isNew: true,
      isFeatured: false
    },
    {
      id: 2,
      title: "Market Analysis Techniques", 
      description: "Advanced methods for analyzing real estate markets and identifying opportunities.",
      category: "Category two",
      subCategory: "Sub category one",
      duration: "18:45",
      accessType: "Subscriber",
      isNew: false,
      isFeatured: true
    },
    {
      id: 3,
      title: "Property Financing Options",
      description: "Comprehensive guide to different financing strategies for real estate investments.",
      category: "Category one",
      subCategory: "Sub category two", 
      duration: "32:15",
      accessType: "Investor",
      isNew: false,
      isFeatured: false
    },
    {
      id: 4,
      title: "Tax Strategies for Investors",
      description: "Legal tax optimization strategies every real estate investor should know.",
      category: "Category three",
      subCategory: "Sub category one",
      duration: "28:20",
      accessType: "Investor",
      isNew: true,
      isFeatured: true
    },
    {
      id: 5,
      title: "Property Management Essentials",
      description: "Best practices for managing rental properties and tenant relationships.",
      category: "Category four",
      subCategory: "Sub category two",
      duration: "22:10",
      accessType: "Public",
      isNew: false,
      isFeatured: false
    },
    {
      id: 6,
      title: "Commercial vs Residential Investing",
      description: "Compare the pros and cons of commercial and residential real estate investing.",
      category: "Category five",
      subCategory: "Sub category one",
      duration: "35:40", 
      accessType: "Subscriber",
      isNew: false,
      isFeatured: false
    }
  ];

  const categories = [
    "Category one", "Category two", "Category three", "Category four", 
    "Category five", "Category six", "Category seven", "Category eight",
    "Category nine", "Category ten", "Category eleven", "Category twelve",
    "Category thirteen", "Category fourteen", "Category fifteen"
  ];
  const subCategories = ["Sub category one", "Sub category two"];
  const [selectedVideoTab, setSelectedVideoTab] = useState("all");

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
    const matchesSubCategory = video.subCategory === selectedSubCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  const sortedVideos = [...filteredVideos].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return b.id - a.id; // Assuming higher ID means newer
      case "most-viewed":
        return b.id - a.id; // Fallback to newest since views removed
      case "a-z":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const getAccessBadgeColor = (accessType: string) => {
    switch (accessType) {
      case "Public":
        return "bg-green-100 text-green-800";
      case "Subscriber":
        return "bg-blue-100 text-blue-800";
      case "Investor":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header with Search and Sorting */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="flex items-center justify-between max-lg:flex-wrap max-lg:gap-2">
              <h1 className="text-lg font-medium text-black  max-md:text-base">Video Library</h1>
              
              <div className="flex items-center space-x-3 max-md:flex-col max-md:gap-2 max-md:w-full max-md:space-x-0">
                {/* Search Bar */}
                <div className="relative max-md:w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search videos..."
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
                      <SelectItem value="most-viewed">Most Viewed</SelectItem>
                      <SelectItem value="a-z">A–Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Categories and Sub Categories */}
          <div className="bg-white rounded-lg p-2" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            {/* Category Filters with Scroll Arrows */}
            <div className="relative flex items-center mb-4">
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

            {/* Sub Category Filters */}
            <div className="flex gap-3 border-b border-gray-200 pb-2">
              {subCategories.map((subCategory) => (
                <button
                  key={subCategory}
                  onClick={() => setSelectedSubCategory(subCategory)}
                  className={`px-4 py-2 text-sm transition-colors ${
                    subCategory === selectedSubCategory
                      ? "text-[hsl(var(--gold))] border-b-2 border-[hsl(var(--gold))] font-medium"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {subCategory}
                </button>
              ))}
            </div>
          </div>

          {/* Videos Grid */}
          <div className="bg-white rounded-lg p-3" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            {/* Video Tabs */}
            <div className="flex justify-between items-center mb-6 max-lg:mb-4">
              <h2 className="text-lg font-medium text-black max-md:text-base">Video Content</h2>
              <div className="flex gap-6 max-lg:gap-4">
                <button
                  onClick={() => setSelectedVideoTab("all")}
                  className={`text-sm transition-colors ${
                    selectedVideoTab === "all"
                      ? "text-blue-500 font-medium"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  All videos
                </button>
                <button
                  onClick={() => setSelectedVideoTab("saved")}
                  className={`text-sm transition-colors ${
                    selectedVideoTab === "saved"
                      ? "text-[hsl(var(--gold))] font-medium"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Liked videos
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(selectedVideoTab === "all" ? sortedVideos.slice(0, 9) : [videos[0]]).map((video) => (
                <Link key={video.id} to={`/video/${video.id}`}>
                  <Card className="shadow-sm border border-gray-200 hover:shadow-lg transition-shadow group cursor-pointer">
                    <div className="relative">
                      <div className="relative w-full h-40 rounded-t-lg overflow-hidden">
                        {/* Thumbnail Image */}
                        <img 
                          src="/src/assets/property-image.jpg" 
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 bg-black bg-opacity-60 rounded-full flex items-center justify-center z-10">
                            <Play className="w-6 h-6 text-white ml-1" />
                          </div>
                        </div>
                        
                        {/* Duration Badge */}
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {video.duration}
                        </div>

                        {/* Labels */}
                        <div className="absolute top-2 left-2 flex gap-1">
                          {video.isNew && (
                            <Badge className="bg-red-500 text-white text-xs">New</Badge>
                          )}
                          {video.isFeatured && (
                            <Badge className="bg-orange-500 text-white text-xs flex items-center">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <CardHeader className="pb-2 pt-3">
                      <CardTitle className="text-sm font-semibold leading-tight text-black line-clamp-2">
                        {video.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="pt-0 pb-3 space-y-2">
                      <p className="text-xs text-gray-600 line-clamp-2">{video.description}</p>
                      <div className="flex items-center justify-between">
                        {/* Access Badge */}
                        <Badge className={`text-xs ${getAccessBadgeColor(video.accessType)}`}>
                          {video.accessType}
                        </Badge>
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

export default Videos;