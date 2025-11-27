import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit3, Save, X, Lock, MapPin, Briefcase, User, Mail, Phone, Globe, Calendar } from "lucide-react";
import Layout from "@/components/Layout";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditingBasic, setIsEditingBasic] = useState(false);
  const [isEditingOther, setIsEditingOther] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(true);

  const [basicInfo, setBasicInfo] = useState({
    name: "John Investor",
    email: "john.investor@email.com",
    phone: "+1 (555) 123-4567"
  });

  const [otherInfo, setOtherInfo] = useState({
    country: "United States",
    state: "California", 
    city: "San Francisco",
    linkedin: "https://linkedin.com/in/johninvestor",
    experience: "5-10 years",
    interests: "Residential, Commercial",
    about: "Experienced real estate investor focused on value-add opportunities in emerging markets."
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleSaveBasic = () => {
    setIsEditingBasic(false);
    // Save basic info logic here
  };

  const handleSaveOther = () => {
    setIsEditingOther(false);
    // Save other info logic here
  };

  const handleSavePassword = () => {
    if (passwordData.newPassword === passwordData.confirmPassword) {
      setIsEditingPassword(false);
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      // Save password logic here
    }
  };

  const BasicInfoView = () => (
    <div className="space-y-4 max-lg:space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-black max-lg:text-lg max-md:text-base">Basic Information</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditingBasic(true)}
          className="h-8 w-8 p-0 text-gray-medium hover:text-black"
        >
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <User className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Full Name</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{basicInfo.name}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Mail className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Email Address</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{basicInfo.email}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Phone className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Phone Number</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{basicInfo.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const BasicInfoEdit = () => (
    <div className="space-y-4 max-lg:space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-black max-lg:text-lg max-md:text-base">Basic Information</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditingBasic(false)}
          className="h-8 w-8 p-0 text-gray-medium hover:text-black"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-2">
        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={basicInfo.name}
            onChange={(e) => setBasicInfo({ ...basicInfo, name: e.target.value })}
          />
        </div>
        
        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            value={basicInfo.email}
            disabled={true}
            className="bg-gray-50"
          />
          <p className="text-xs text-gray-medium">Email cannot be changed</p>
        </div>
        
        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={basicInfo.phone}
            disabled={true}
            className="bg-gray-50"
          />
          <p className="text-xs text-gray-medium">Phone cannot be changed</p>
        </div>
        
        <div className="flex space-x-2 pt-3">
          <Button onClick={handleSaveBasic} variant="gold" size="sm" className="font-medium">
            <Save className="w-4 h-4 mr-0" />
            Save Changes
          </Button>
          <Button onClick={() => setIsEditingBasic(false)} variant="outline" size="sm">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );

  const OtherInfoView = () => (
    <div className="space-y-4 max-lg:space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-black max-lg:text-lg max-md:text-base">Additional Information</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditingOther(true)}
          className="h-8 w-8 p-0 text-gray-medium hover:text-black"
        >
          <Edit3 className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <MapPin className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Location</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{otherInfo.city}, {otherInfo.state}, {otherInfo.country}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Briefcase className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Investment Experience</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{otherInfo.experience}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Calendar className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">Interested In</p>
            <p className="text-black font-semibold max-lg:text-base max-md:text-sm">{otherInfo.interests}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4 p-2 bg-white rounded-lg border border-gray-100 max-md:space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Globe className="w-4 h-4 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-medium mb-1 max-md:text-xs">LinkedIn Profile</p>
            <a href={otherInfo.linkedin} target="_blank" rel="noopener noreferrer" 
               className="text-gold hover:text-gold-dark transition-colors font-semibold max-lg:text-base max-md:text-sm break-all">
              {otherInfo.linkedin}
            </a>
          </div>
        </div>

        <div className="p-2 bg-white rounded-lg border border-gray-100">
          <p className="text-sm font-medium text-gray-medium mb-2">About Me</p>
          <p className="text-black leading-relaxed max-lg:text-sm">{otherInfo.about}</p>
        </div>
      </div>
    </div>
  );

  const OtherInfoEdit = () => (
    <div className="space-y-4 max-lg:space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-black max-lg:text-lg max-md:text-base">Additional Information</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditingOther(false)}
          className="h-8 w-8 p-0 text-gray-medium hover:text-black"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2 max-lg:space-y-1">
            <Label htmlFor="country">Country</Label>
            <Select value={otherInfo.country} onValueChange={(value) => setOtherInfo({ ...otherInfo, country: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="United States">United States</SelectItem>
                <SelectItem value="Canada">Canada</SelectItem>
                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 max-lg:space-y-1">
            <Label htmlFor="state">State</Label>
            <Select value={otherInfo.state} onValueChange={(value) => setOtherInfo({ ...otherInfo, state: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="California">California</SelectItem>
                <SelectItem value="New York">New York</SelectItem>
                <SelectItem value="Texas">Texas</SelectItem>
                <SelectItem value="Florida">Florida</SelectItem>
                <SelectItem value="Illinois">Illinois</SelectItem>
                <SelectItem value="Pennsylvania">Pennsylvania</SelectItem>
                <SelectItem value="Ohio">Ohio</SelectItem>
                <SelectItem value="Georgia">Georgia</SelectItem>
                <SelectItem value="North Carolina">North Carolina</SelectItem>
                <SelectItem value="Michigan">Michigan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={otherInfo.city}
            onChange={(e) => setOtherInfo({ ...otherInfo, city: e.target.value })}
          />
        </div>

        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="linkedin">LinkedIn Profile</Label>
          <Input
            id="linkedin"
            value={otherInfo.linkedin}
            onChange={(e) => setOtherInfo({ ...otherInfo, linkedin: e.target.value })}
          />
        </div>

        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="experience">Investment Experience</Label>
          <Select value={otherInfo.experience} onValueChange={(value) => setOtherInfo({ ...otherInfo, experience: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-2 years">0-2 years</SelectItem>
              <SelectItem value="3-5 years">3-5 years</SelectItem>
              <SelectItem value="5-10 years">5-10 years</SelectItem>
              <SelectItem value="10+ years">10+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 max-lg:space-y-1">
          <Label>Interested In</Label>
          <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1 max-md:gap-1">
            {["Residential", "Commercial", "Industrial", "Retail", "Land Development", "Mixed Use"].map((interest) => (
              <label key={interest} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={otherInfo.interests.includes(interest)}
                  onChange={(e) => {
                    const interests = otherInfo.interests.split(", ").filter(i => i.trim());
                    if (e.target.checked) {
                      setOtherInfo({ ...otherInfo, interests: [...interests, interest].join(", ") });
                    } else {
                      setOtherInfo({ ...otherInfo, interests: interests.filter(i => i !== interest).join(", ") });
                    }
                  }}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">{interest}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-2 max-lg:space-y-1">
          <Label htmlFor="about">About Me</Label>
          <Textarea
            id="about"
            value={otherInfo.about}
            onChange={(e) => setOtherInfo({ ...otherInfo, about: e.target.value })}
            className="resize-none"
            rows={3}
          />
        </div>
        
        <div className="flex space-x-2 pt-3">
          <Button onClick={handleSaveOther} variant="gold" size="sm" className="font-medium">
            <Save className="w-4 h-4 mr-0" />
            Save Changes
          </Button>
          <Button onClick={() => setIsEditingOther(false)} variant="outline" size="sm">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );

  const PasswordSection = () => (
    <div className="space-y-4 max-lg:space-y-2">
        <div className="flex items-center space-x-3">
          <h3 className="text-xl font-semibold text-black max-lg:text-lg max-md:text-base">Security Settings</h3>
        </div>
      
      {!isEditingPassword ? (
        <div className="space-y-3 max-lg:space-y-2">
          <p className="text-gray-medium max-md:text-sm">Click the edit button to change your password</p>
          <div className="bg-gold/5 border border-gold/20 rounded-lg p-4">
            <p className="text-sm text-black">
              <strong>Security Tip:</strong> Use a strong password with at least 8 characters, including uppercase, lowercase, numbers, and special characters.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 max-lg:space-y-2">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="space-y-2 max-lg:space-y-1">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              />
            </div>

            <div className="space-y-2 max-lg:space-y-1">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              />
            </div>

            <div className="space-y-2 max-lg:space-y-1">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              />
            </div>
          </div>

          <div className="flex space-x-2 pt-2">
            <Button onClick={handleSavePassword} variant="gold" size="sm" className="font-medium">
              Update Password
            </Button>
            <Button onClick={() => setIsEditingPassword(false)} variant="outline" size="sm">
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  const sidebarItems = [
    { id: "profile", label: "My Profile", icon: User },
    { id: "password", label: "Security", icon: Lock },
  ];

  return (
    <Layout>
      <div className="min-h-screen p-4 py-0 px-0">
        <div className="space-y-2">
          {/* Header */}
          <div className="bg-white rounded-lg p-2" style={{
          boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)'
        }}>
            <h1 className="text-lg font-medium text-black max-md:text-base">Profile Settings</h1>
          </div>

          {/* Main Container */}
          <div className="bg-white min-h-[600px] rounded-lg p-2" style={{ boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.06)' }}>
            <div className="flex max-md:flex-wrap">
              {/* Left Sidebar - Tag Style Navigation */}
              <div className="w-64 p-4 pl-2 border-r border-gray-100 max-xl:w-60 max-lg:w-52 max-md:w-full max-md:border-r-0 max-md:p-2">
                <nav className="space-y-3">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 rounded-full text-left transition-all text-sm font-medium ${
                        activeTab === item.id
                          ? "bg-gold text-white shadow-sm"
                          : "text-gray-600 hover:bg-gray-50 hover:text-black border border-gray-200"
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Right Content */}
              <div className="flex-1 p-6 max-lg:p-4 max-md:w-full max-md:p-2 [&_*]:max-md:whitespace-normal [&_*]:max-md:break-words">
                {activeTab === "profile" && (
                   <div className="space-y-3">
                     {/* Basic Info Section */}
                     <div>
                      {isEditingBasic ? <BasicInfoEdit /> : <BasicInfoView />}
                    </div>

                    {/* Other Info Section */}
                    <div>
                      {isEditingOther ? <OtherInfoEdit /> : <OtherInfoView />}
                    </div>
                  </div>
                )}

                {activeTab === "password" && (
                  <div className="max-w-2xl">
                    <PasswordSection />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
