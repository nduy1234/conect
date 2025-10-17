import { Home, User, BookOpen, MessageCircle, Briefcase } from 'lucide-react';

type Tab = 'home' | 'profile' | 'resource' | 'message' | 'startups';

interface BottomNavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'home' as Tab, icon: Home, label: 'Home' },
    { id: 'startups' as Tab, icon: Briefcase, label: 'Startups' },
    { id: 'resource' as Tab, icon: BookOpen, label: 'Resources' },
    { id: 'message' as Tab, icon: MessageCircle, label: 'Messages' },
    { id: 'profile' as Tab, icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-effect border-t border-border z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl transition-all duration-200 hover-elevate ${
              activeTab === id
                ? 'text-primary'
                : 'text-foreground-muted'
            }`}
            data-testid={`tab-${id}`}
          >
            <Icon className={`w-6 h-6 mb-1 transition-transform ${
              activeTab === id ? 'scale-110' : 'scale-100'
            }`} />
            <span className={`text-xs font-medium ${
              activeTab === id ? 'font-semibold' : 'font-normal'
            }`}>
              {label}
            </span>
            {activeTab === id && (
              <div className="absolute -bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
