import { useState } from 'react';
import { AuthScreen } from '@/components/AuthScreen';
import { WelcomeOnboarding } from '@/components/WelcomeOnboarding';
import { BottomNavigation } from '@/components/BottomNavigation';
import { HomeFeed } from '@/components/HomeFeed';
import { ProfileScreen } from '@/components/ProfileScreen';
import { MessagingScreen } from '@/components/MessagingScreen';
import { ResourcesScreen } from '@/components/ResourcesScreen';
import { StartupsScreen } from '@/components/StartupsScreen';

type Screen = 'auth' | 'welcome' | 'main';
type Tab = 'home' | 'profile' | 'resource' | 'message' | 'startups';
type WelcomeOption = 'network' | 'collaborate' | 'explore';

interface UserData {
  id: string;
  name: string;
  firstName: string;
  email: string;
}

export default function Index() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('auth');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [user, setUser] = useState<UserData | null>(null);

  const handleAuthSuccess = (userData: UserData) => {
    setUser(userData);
    setCurrentScreen('welcome');
  };

  const handleWelcomeComplete = async (preferences: WelcomeOption[]) => {
    if (user) {
      // Save preferences to backend
      try {
        await fetch(`/api/users/${user.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ welcomePreferences: preferences })
        });
      } catch (error) {
        console.error('Failed to save preferences:', error);
      }
    }
    setCurrentScreen('main');
  };

  if (currentScreen === 'auth') {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} onScreenChange={() => {}} />;
  }

  if (currentScreen === 'welcome' && user) {
    return <WelcomeOnboarding user={user} onComplete={handleWelcomeComplete} />;
  }

  if (currentScreen === 'main' && user) {
    return (
      <div className="mobile-container">
        <div className="min-h-screen bg-gradient-background">
          <div className="pb-20 custom-scrollbar overflow-y-auto" style={{ height: 'calc(100vh - 64px)' }}>
            {activeTab === 'home' && <HomeFeed user={user} />}
            {activeTab === 'profile' && <ProfileScreen user={user} />}
            {activeTab === 'resource' && <ResourcesScreen />}
            {activeTab === 'message' && <MessagingScreen user={user} />}
            {activeTab === 'startups' && <StartupsScreen />}
          </div>
          <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>
    );
  }

  return null;
}
