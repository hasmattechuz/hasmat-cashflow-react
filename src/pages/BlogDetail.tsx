import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { ArrowLeft, Calendar, Clock, User, Heart, Bookmark, Share2 } from "lucide-react";

const BlogDetail = () => {
  const { id } = useParams();

  // Mock blog data - in real app this would come from API
  const blog = {
    id: 1,
    title: "The Ultimate Guide to Real Estate Market Analysis",
    content: `
      <h2>Understanding Market Fundamentals</h2>
      <p>Real estate market analysis is a crucial skill for any serious investor. It involves examining various factors that influence property values and market trends in a specific area.</p>
      
      <h3>Key Market Indicators</h3>
      <p>When analyzing a real estate market, several key indicators should be considered:</p>
      <ul>
        <li>Population growth and demographics</li>
        <li>Employment rates and job market diversity</li>
        <li>Average income levels and economic stability</li>
        <li>Infrastructure development and transportation</li>
        <li>Supply and demand dynamics</li>
      </ul>

      <h3>Data Collection and Sources</h3>
      <p>Successful market analysis relies on accurate and current data. Some of the most reliable sources include:</p>
      <p>Government agencies such as the Census Bureau and Bureau of Labor Statistics provide comprehensive demographic and economic data. Local MLS systems offer detailed information about recent sales and current listings.</p>

      <h3>Analyzing Market Trends</h3>
      <p>Once you've collected the necessary data, the next step is to analyze trends and patterns. Look for:</p>
      <p>Price appreciation rates over the past 3-5 years, seasonal fluctuations in sales activity, average days on market for different property types, and inventory levels compared to historical norms.</p>

      <h3>Making Investment Decisions</h3>
      <p>With thorough market analysis complete, you can make informed investment decisions. Consider how your findings align with your investment goals and risk tolerance.</p>
      
      <p>Remember that market analysis is an ongoing process. Markets change, and successful investors continuously monitor conditions to identify new opportunities and potential risks.</p>
    `,
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Market Analysis",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=300&fit=crop",
    tags: ["Market Analysis", "Real Estate", "Investment", "Data Analysis"]
  };

  return (
    <Layout>
      <div className="min-h-screen p-6 py-0 px-0">
        <div className="max-w-4xl mx-auto space-y-2">
          {/* Back Button */}
          <div className="flex items-center mb-3">
            <Link to="/blogs">
              <Button 
                variant="outline" 
                size="sm"
                className="flex items-center space-x-2 border-[hsl(var(--secondary))] text-[hsl(var(--secondary))] hover:bg-[hsl(var(--secondary))]/10"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Blog Library</span>
              </Button>
            </Link>
          </div>

          {/* Blog Header */}
          <div className="bg-white rounded-lg p-6 max-lg:p-4" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div className="space-y-4 max-lg:space-y-3">
              {/* Category Badge */}
              <Badge className="bg-[hsl(var(--gold))] text-[hsl(var(--primary-foreground))]">
                {blog.category}
              </Badge>
              
              {/* Title */}
              <h1 className="text-2xl font-bold text-black leading-tight max-lg:text-xl">{blog.title}</h1>
              
               {/* Meta Info */}
               <div className="flex items-center space-x-4 text-sm text-gray-600">
                 <div className="flex items-center">
                   <Calendar className="w-4 h-4 mr-1" />
                   {blog.date}
                 </div>
                 <div className="flex items-center">
                   <Clock className="w-4 h-4 mr-1" />
                   {blog.readTime}
                 </div>
               </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-lg overflow-hidden" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <img 
              src={blog.image} 
              alt={blog.title}
              className="w-full h-64 object-cover max-md:h-full max-md:max-h-[300px]"
            />
          </div>

          {/* Blog Content */}
          <div className="bg-white rounded-lg p-6 max-lg:p-4" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <div 
              className="prose prose-gray max-w-none max-md:[&_h2]:text-base max-md:text-sm"
              dangerouslySetInnerHTML={{ 
                __html: blog.content.replace(/\n\s*\n/g, '</p><p>').replace(/\n/g, '<br/>') 
              }}
            />
          </div>

          {/* Related Articles */}
          <div className="bg-white rounded-lg p-4" style={{
            boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
          }}>
            <h3 className="text-lg font-medium text-black mb-4">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  id: 2,
                  title: "5 Creative Financing Strategies for Real Estate Investors",
                  category: "Financing",
                  readTime: "6 min read",
                  date: "March 12, 2024",
                  image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=300&fit=crop"
                },
                {
                  id: 3,
                  title: "Tax Benefits Every Real Estate Investor Should Know",
                  category: "Tax Strategy",
                  readTime: "10 min read",
                  date: "March 10, 2024",
                  image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop"
                },
                {
                  id: 4,
                  title: "Building Your First Real Estate Portfolio",
                  category: "Portfolio Building",
                  readTime: "12 min read",
                  date: "March 8, 2024",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop"
                }
              ].map((article) => (
                <Link key={article.id} to={`/blog/${article.id}`}>
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
                    <div className="relative w-full h-40">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="bg-[hsl(var(--gold))] text-[hsl(var(--primary-foreground))] text-xs px-2 py-1 rounded">
                          {article.category}
                        </div>
                        <div className="text-xs text-gray-500">
                          {article.date}
                        </div>
                      </div>
                      <h4 className="text-sm font-semibold text-black mb-2 line-clamp-2 leading-tight">
                        {article.title}
                      </h4>
                      <div className="flex items-center text-xs text-gray-600">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlogDetail;