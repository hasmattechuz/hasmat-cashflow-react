import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { ArrowLeft, Play, Clock, Heart, Bookmark, Star } from "lucide-react";

const VideoDetail = () => {
  const { id } = useParams();

  // Mock video data - in real app this would come from API
  const video = {
    id: 1,
    title: "Real Estate Investment Fundamentals",
    description: "Learn the basics of real estate investing including key metrics and analysis techniques. This comprehensive course covers everything from market analysis to property evaluation and investment strategies.",
    category: "Category one",
    subCategory: "Sub category one",
    duration: "25:30",
    accessType: "Public",
    isNew: true,
    isFeatured: false,
    isLiked: false,
    isSaved: false
  };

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
      <div className="min-h-screen p-6 py-0 px-0">
        <div className="space-y-2">
          {/* Back Button */}
          <div className="flex items-center mb-3">
            <Link to="/videos">
              <Button 
                variant="outline" 
                size="sm"
                className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Video Library</span>
              </Button>
            </Link>
          </div>

          {/* Video Header */}
          <div className="bg-white rounded-lg p-3" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="space-y-3 max-md:space-y-2">
              {/* Title */}
              <h1 className="text-lg font-medium text-black max-md:text-base ">{video.title}</h1>
              
              {/* Description */}
              <p className="text-gray-700 leading-relaxed max-md:text-sm">{video.description}</p>
              
              {/* Video Meta Info */}
              <div className="flex items-center justify-between max-md:flex-wrap max-md:items-end">
                <div className="flex items-center space-x-4 max-md:flex-wrap max-md:space-x-0 max-md:flex-col max-md:space-y-1">
                  <div className="flex items-center space-x-2 max-md:w-full">
                    <span className="text-xs text-gray-600">Category:</span>
                    <span className="text-sm font-medium text-black">{video.category}</span>
                  </div>
                  <div className="flex items-center space-x-2 max-md:w-full">
                    <span className="text-xs text-gray-600">Sub Category:</span>
                    <span className="text-sm font-medium text-black">{video.subCategory}</span>
                  </div>
                  <div className="flex items-center space-x-2 max-md:w-full">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{video.duration}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className={`flex items-center space-x-2 ${
                      video.isLiked ? "text-red-500 border-red-500" : "text-gray-600"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${video.isLiked ? "fill-current" : ""}`} />
                    <span className="max-lg:hidden">Like</span>
                  </Button>
                  
                  {/* Removed Save button - keeping only Like button */}
                </div>
              </div>

              {/* Badges */}
              <div className="flex items-center space-x-2">
                <Badge className={`text-xs ${getAccessBadgeColor(video.accessType)}`}>
                  {video.accessType}
                </Badge>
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

          {/* Video Player */}
          <div className="bg-white rounded-lg p-3" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden max-lg:h-[400px] max-md:h-[240px]">
              {/* Thumbnail Image */}
              <img 
                src="/src/assets/property-image.jpg" 
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 max-lg:h-14 max-lg:w-14 max-md:h-12 max-md:w-12 bg-black bg-opacity-60 rounded-full flex items-center justify-center cursor-pointer hover:bg-black hover:bg-opacity-80 transition-colors z-10">
                  <Play className="w-10 h-10 max-lg:h-7 max-lg:w-7 max-md:h-6 max-md:w-6 text-white ml-1 max-lg:ml-0.5" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default VideoDetail;