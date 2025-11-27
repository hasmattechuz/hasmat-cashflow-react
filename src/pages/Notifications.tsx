import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, AlertTriangle, XCircle, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "positive",
      title: "Market Alert: Downtown Property Prices Up 8%",
      message: "Properties in the downtown area have shown significant growth this quarter.",
      time: "2 hours ago",
      isRead: false
    },
    {
      id: 2,
      type: "positive",
      title: "Property Analysis Complete",
      message: "Your analysis for 123 Oak Street is ready for review.",
      time: "5 hours ago",
      isRead: true
    },
    {
      id: 3,
      type: "alert",
      title: "Inspection Reminder",
      message: "Property inspection scheduled for tomorrow at 2:00 PM.",
      time: "1 day ago",
      isRead: false
    },
    {
      id: 4,
      type: "negative",
      title: "System Maintenance",
      message: "Scheduled maintenance will occur tonight from 11 PM to 2 AM EST.",
      time: "2 days ago",
      isRead: true
    },
    {
      id: 5,
      type: "positive",
      title: "New Investment Opportunity",
      message: "A high-potential property matching your criteria is now available.",
      time: "3 days ago",
      isRead: false
    }
  ]);

  const handleNotificationClick = (id: number) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, isRead: true } : notification
    ));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'negative':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
  };

  const getNotificationBgColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-green-50';
      case 'alert':
        return 'bg-orange-50';
      case 'negative':
        return 'bg-red-50';
      default:
        return 'bg-green-50';
    }
  };

  return (
    <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header */}
          <div className="bg-white rounded-lg p-2" style={{
          boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
        }}>
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-medium text-black max-md:text-base">Notifications</h1>
              <div className="flex items-center space-x-2">
                <Badge className="bg-white text-black border border-gray-300">{notifications.filter(n => !n.isRead).length} unread</Badge>
              </div>
            </div>
          </div>

          {/* Main Container */}
          <div className="bg-white min-h-[600px] rounded-lg p-2" style={{ boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)' }}>
            <div className="space-y-3">
              {notifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`shadow-sm hover:shadow-md transition-shadow cursor-pointer border ${
                    !notification.isRead ? 'bg-gold/5 border-l-4 border-l-gold' : 'border-l-4 border-l-gold'
                  }`}
                  style={{ borderColor: '#EBEBEB' }}
                  onClick={() => handleNotificationClick(notification.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start space-x-4 max-md:space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getNotificationBgColor(notification.type)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className={`font-semibold ${
                              !notification.isRead ? 'text-black' : 'text-gray-medium'
                            }`}>
                              {notification.title}
                            </h3>
                            <p className="text-gray-medium mt-1 text-sm">
                              {notification.message}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-gold rounded-full"></div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-medium mt-2">{notification.time}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {notifications.length === 0 && (
              <Card className="shadow-sm border-0">
                <CardContent className="p-12 text-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-medium mb-2">No notifications</h3>
                  <p className="text-gray-medium">You're all caught up! New notifications will appear here.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Notifications;