import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit3, Save, X, User, Mail, Camera, CheckCircle, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Profile = () => {
  const { user, login, logout, isLoading } = useAuth();
  const [isEditingBasic, setIsEditingBasic] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleSaveBasic = async () => {
    if (!user) return; // Guard against null user
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveMessage("Profile updated successfully!");
      
      // Clear message after 3 seconds
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (error) {
      console.error('Save failed:', error);
    } finally {
      setIsEditingBasic(false);
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && user) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Update user in auth context would trigger re-render
        login({ ...user, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const ProfileCard = () => (
    <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 relative">
      <div className="px-6 space-y-12">
        {/* Avatar and User Info */}
        <div className="flex flex-col items-center space-y-4">
          <span className="relative flex shrink-0 overflow-hidden rounded-full size-20">
            <img 
              className="aspect-square size-full object-cover" 
              alt={user.name} 
              src={user.avatar} 
            />
          </span>
          <div className="text-center">
            <h5 className="flex items-center gap-2 text-xl font-semibold">
              {user.name}
            </h5>
            <div className="text-muted-foreground text-sm">{user.username}</div>
          </div>
        </div>

        {/* Stats Grid - Removed */}

        {/* Contact Information */}
        <div className="flex flex-col justify-center gap-y-4">
          <div className="flex items-center justify-center gap-3 text-sm">
            <Mail className="text-muted-foreground size-4" />
            {user.email}
          </div>
        </div>

        {/* Logout Button */}
        <div className="flex justify-center pt-4 border-t">
          <Button 
            onClick={logout}
            variant="destructive"
            size="sm"
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isLoading ? (
              <>
                <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Logging out...
              </>
            ) : (
              <>
                <LogOut className="size-4 mr-2" />
                Sign Out
              </>
            )}
          </Button>
        </div>

        {/* Success Message */}
        {saveMessage && (
          <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700">
            <CheckCircle className="size-4" />
            <span className="text-sm font-medium">{saveMessage}</span>
          </div>
        )}
      </div>
    </div>
  );

  const ProfileEditCard = () => (
    <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 relative">
      <div className="px-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="relative flex shrink-0 overflow-hidden rounded-full size-20">
                <img 
                  className="aspect-square size-full object-cover" 
                  alt={user.name} 
                  src={user.avatar} 
                />
              </span>
              <label className="absolute -bottom-1 -right-1 flex items-center justify-center w-6 h-6 bg-primary rounded-full cursor-pointer hover:bg-primary/90 transition-colors">
                <Camera className="size-3 text-primary-foreground" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
            </div>
            <div>
              <h5 className="text-lg font-semibold">Edit Profile</h5>
              <div className="text-muted-foreground text-sm">Update your personal information</div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsEditingBasic(false)}
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Form Fields */}
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
            <Input
              id="name"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="Enter your full name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-medium">Username/Title</Label>
            <Input
              id="username"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              placeholder="Enter your username or title"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
            <Input
              id="email"
              value={user.email}
              disabled={true}
              className="bg-muted/50 cursor-not-allowed"
            />
            <p className="text-xs text-muted-foreground">Email cannot be changed</p>
          </div>
          

        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex gap-2">
            <Button 
              onClick={handleSaveBasic} 
              size="sm"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save Changes
                </>
              )}
            </Button>
            <Button 
              onClick={() => setIsEditingBasic(false)} 
              variant="outline"
              size="sm"
              disabled={isLoading}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
          <p className="text-muted-foreground">Manage your personal information and preferences</p>
        </div>

        {/* Main Content */}
        {isEditingBasic ? <ProfileEditCard /> : <ProfileCard />}
      </div>
    </div>
  );
};

export default Profile;
