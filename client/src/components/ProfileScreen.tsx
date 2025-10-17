import { useState, useRef } from 'react';
import { Camera, Video, Upload, Save, Settings as SettingsIcon, Eye, EyeOff, Bell, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface ProfileScreenProps {
  user: { id: string; name: string; email: string; firstName: string };
}

export function ProfileScreen({ user }: ProfileScreenProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [showPrivacySettings, setShowPrivacySettings] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const { toast } = useToast();
  
  const [profileData, setProfileData] = useState({
    startupStory: '',
    companyName: '',
    location: '',
    industry: '',
    goals: '',
    favoriteStartup: ''
  });
  
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'private'>('public');
  const [messagingPrivacy, setMessagingPrivacy] = useState<'anyone' | 'favorites'>('anyone');
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [favoritesNotifications, setFavoritesNotifications] = useState(true);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const updateUserMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest(`/api/users/${user.id}`, {
        method: 'PATCH',
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update profile",
        variant: "destructive"
      });
    }
  });

  const handleSaveProfile = async () => {
    updateUserMutation.mutate({
      ...profileData,
      profileVisibility,
      messagingPrivacy,
      messageNotifications,
      favoritesNotifications,
    });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedVideo(e.target.files[0]);
    }
  };

  if (showNotificationSettings) {
    return (
      <div className="p-6 space-y-6 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Notifications</h1>
          <button
            onClick={() => setShowNotificationSettings(false)}
            className="text-foreground-secondary hover:text-foreground transition-colors"
            data-testid="button-close-notifications"
          >
            <Eye className="w-6 h-6" />
          </button>
        </div>

        <div className="glass-effect rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Message Notifications</h3>
                <p className="text-sm text-foreground-secondary">Get notified about new messages</p>
              </div>
            </div>
            <Switch
              checked={messageNotifications}
              onCheckedChange={setMessageNotifications}
              data-testid="switch-message-notifications"
            />
          </div>

          <div className="h-px bg-border"></div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Favorites Activity</h3>
                <p className="text-sm text-foreground-secondary">Updates from your favorite startups</p>
              </div>
            </div>
            <Switch
              checked={favoritesNotifications}
              onCheckedChange={setFavoritesNotifications}
              data-testid="switch-favorites-notifications"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showPrivacySettings) {
    return (
      <div className="p-6 space-y-6 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Privacy Settings</h1>
          <button
            onClick={() => setShowPrivacySettings(false)}
            className="text-foreground-secondary hover:text-foreground transition-colors"
            data-testid="button-close-privacy"
          >
            <Eye className="w-6 h-6" />
          </button>
        </div>

        <div className="glass-effect rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Profile Visibility
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setProfileVisibility('public')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  profileVisibility === 'public'
                    ? 'border-primary bg-primary/10'
                    : 'border-border glass-effect'
                }`}
                data-testid="button-visibility-public"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="font-semibold text-foreground">Public</p>
                    <p className="text-sm text-foreground-secondary">Everyone can see your profile</p>
                  </div>
                  {profileVisibility === 'public' && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  )}
                </div>
              </button>

              <button
                onClick={() => setProfileVisibility('private')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  profileVisibility === 'private'
                    ? 'border-primary bg-primary/10'
                    : 'border-border glass-effect'
                }`}
                data-testid="button-visibility-private"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="font-semibold text-foreground">Private</p>
                    <p className="text-sm text-foreground-secondary">Only connections can see your profile</p>
                  </div>
                  {profileVisibility === 'private' && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  )}
                </div>
              </button>
            </div>
          </div>

          <div className="h-px bg-border"></div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Messaging Privacy</h3>
            <div className="space-y-3">
              <button
                onClick={() => setMessagingPrivacy('anyone')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  messagingPrivacy === 'anyone'
                    ? 'border-primary bg-primary/10'
                    : 'border-border glass-effect'
                }`}
                data-testid="button-messaging-anyone"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="font-semibold text-foreground">Anyone</p>
                    <p className="text-sm text-foreground-secondary">Anyone can send you messages</p>
                  </div>
                  {messagingPrivacy === 'anyone' && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  )}
                </div>
              </button>

              <button
                onClick={() => setMessagingPrivacy('favorites')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  messagingPrivacy === 'favorites'
                    ? 'border-primary bg-primary/10'
                    : 'border-border glass-effect'
                }`}
                data-testid="button-messaging-favorites"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="font-semibold text-foreground">Favorites Only</p>
                    <p className="text-sm text-foreground-secondary">Only your favorites can message you</p>
                  </div>
                  {messagingPrivacy === 'favorites' && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showSettings) {
    return (
      <div className="p-6 space-y-6 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Settings</h1>
          <button
            onClick={() => setShowSettings(false)}
            className="text-foreground-secondary hover:text-foreground transition-colors"
            data-testid="button-close-settings"
          >
            <Eye className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => {
              setShowSettings(false);
              setShowPrivacySettings(true);
            }}
            className="w-full p-4 glass-effect rounded-xl hover-elevate transition-all flex items-center justify-between"
            data-testid="button-privacy-settings"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Privacy</p>
                <p className="text-sm text-foreground-secondary">Control your privacy settings</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => {
              setShowSettings(false);
              setShowNotificationSettings(true);
            }}
            className="w-full p-4 glass-effect rounded-xl hover-elevate transition-all flex items-center justify-between"
            data-testid="button-notification-settings"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-warning" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Notifications</p>
                <p className="text-sm text-foreground-secondary">Manage notification preferences</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold gradient-text">My Profile</h1>
        <button
          onClick={() => setShowSettings(true)}
          className="w-10 h-10 glass-effect rounded-xl flex items-center justify-center hover-elevate transition-all"
          data-testid="button-settings"
        >
          <SettingsIcon className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Profile Header */}
      <div className="glass-effect rounded-2xl p-6 text-center">
        <div className="relative inline-block mb-4">
          <Avatar className="w-24 h-24 border-4 border-primary/20">
            <AvatarFallback className="bg-gradient-primary text-white text-2xl font-bold">
              {user.firstName[0]}
            </AvatarFallback>
          </Avatar>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-glow"
            data-testid="button-upload-image"
          >
            <Camera className="w-4 h-4 text-white" />
          </button>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
        </div>
        <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
        <p className="text-foreground-secondary">{user.email}</p>
      </div>

      {/* Media Upload */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="font-semibold text-foreground mb-4">Profile Media</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => imageInputRef.current?.click()}
            className="p-4 border-2 border-dashed border-border rounded-xl hover-elevate transition-all flex flex-col items-center justify-center gap-2"
            data-testid="button-select-image"
          >
            <Camera className="w-6 h-6 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {selectedImage ? selectedImage.name.substring(0, 15) + '...' : 'Add Photo'}
            </span>
          </button>

          <button
            onClick={() => videoInputRef.current?.click()}
            className="p-4 border-2 border-dashed border-border rounded-xl hover-elevate transition-all flex flex-col items-center justify-center gap-2"
            data-testid="button-select-video"
          >
            <Video className="w-6 h-6 text-info" />
            <span className="text-sm font-medium text-foreground">
              {selectedVideo ? selectedVideo.name.substring(0, 15) + '...' : 'Add Video'}
            </span>
          </button>
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoSelect}
            className="hidden"
          />
        </div>
      </div>

      {/* Profile Form */}
      <div className="glass-effect rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-foreground mb-4">Tell Your Story</h3>
        
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Startup Story</label>
          <textarea
            value={profileData.startupStory}
            onChange={(e) => handleProfileChange('startupStory', e.target.value)}
            className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            rows={3}
            placeholder="Share your entrepreneurial journey..."
            data-testid="input-startup-story"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Company Name</label>
          <input
            type="text"
            value={profileData.companyName}
            onChange={(e) => handleProfileChange('companyName', e.target.value)}
            className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            placeholder="Your startup name"
            data-testid="input-company-name"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
            <input
              type="text"
              value={profileData.location}
              onChange={(e) => handleProfileChange('location', e.target.value)}
              className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              placeholder="City, Country"
              data-testid="input-location"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Industry</label>
            <input
              type="text"
              value={profileData.industry}
              onChange={(e) => handleProfileChange('industry', e.target.value)}
              className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              placeholder="e.g., FinTech"
              data-testid="input-industry"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Goals</label>
          <textarea
            value={profileData.goals}
            onChange={(e) => handleProfileChange('goals', e.target.value)}
            className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
            rows={2}
            placeholder="What are you looking to achieve?"
            data-testid="input-goals"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Favorite Startup</label>
          <input
            type="text"
            value={profileData.favoriteStartup}
            onChange={(e) => handleProfileChange('favoriteStartup', e.target.value)}
            className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            placeholder="Which startup inspires you?"
            data-testid="input-favorite-startup"
          />
        </div>

        <Button
          onClick={handleSaveProfile}
          disabled={updateUserMutation.isPending}
          className="w-full bg-gradient-primary text-white rounded-xl hover:shadow-glow"
          size="lg"
          data-testid="button-save-profile"
        >
          {updateUserMutation.isPending ? (
            <span className="flex items-center justify-center">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Saving...
            </span>
          ) : (
            <span className="flex items-center justify-center">
              <Save className="w-5 h-5 mr-2" />
              Save Profile
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
