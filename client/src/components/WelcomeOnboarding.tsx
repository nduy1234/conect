import { useState } from 'react';
import { Users, MessageCircle, BookOpen, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

type WelcomeOption = 'network' | 'collaborate' | 'explore';

interface WelcomeOnboardingProps {
  user: { firstName: string };
  onComplete: (preferences: WelcomeOption[]) => void;
}

export function WelcomeOnboarding({ user, onComplete }: WelcomeOnboardingProps) {
  const [selectedOptions, setSelectedOptions] = useState<WelcomeOption[]>([]);

  const handleOptionToggle = (option: WelcomeOption) => {
    setSelectedOptions(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="mobile-container">
      <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="glass-effect rounded-3xl shadow-xl p-8 text-center animate-scale-in">
            <div className="w-20 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <span className="text-white font-bold text-lg tracking-wide">connect</span>
            </div>
            <h1 className="text-3xl font-bold gradient-text mb-4">
              Welcome {user.firstName}!
            </h1>
            <p className="text-foreground-secondary mb-8">
              What would you like to do? Select all that apply.
            </p>
          </div>

          <div className="space-y-4 mt-6 mb-8">
            <div
              onClick={() => handleOptionToggle('network')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 hover-elevate ${
                selectedOptions.includes('network')
                  ? 'border-primary bg-accent shadow-glass'
                  : 'border-border glass-effect hover:border-primary-light hover:bg-accent/50'
              }`}
              data-testid="option-network"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('network')
                    ? 'bg-gradient-primary shadow-glow'
                    : 'bg-muted'
                }`}>
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Network with others</h3>
                  <p className="text-foreground-secondary text-sm">Connect and build relationships with professionals</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('network')
                    ? 'border-primary bg-primary'
                    : 'border-border'
                }`}>
                  {selectedOptions.includes('network') && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </div>

            <div
              onClick={() => handleOptionToggle('collaborate')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 hover-elevate ${
                selectedOptions.includes('collaborate')
                  ? 'border-success bg-success/10 shadow-success'
                  : 'border-border glass-effect hover:border-success hover:bg-success/5'
              }`}
              data-testid="option-collaborate"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('collaborate')
                    ? 'bg-gradient-success shadow-success'
                    : 'bg-muted'
                }`}>
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Collaborate with others</h3>
                  <p className="text-foreground-secondary text-sm">Work together on projects and share ideas</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('collaborate')
                    ? 'border-success bg-success'
                    : 'border-border'
                }`}>
                  {selectedOptions.includes('collaborate') && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </div>

            <div
              onClick={() => handleOptionToggle('explore')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 hover-elevate ${
                selectedOptions.includes('explore')
                  ? 'border-warning bg-warning/10 shadow-warning'
                  : 'border-border glass-effect hover:border-warning hover:bg-warning/5'
              }`}
              data-testid="option-explore"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('explore')
                    ? 'bg-gradient-warning shadow-warning'
                    : 'bg-muted'
                }`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Explore resources</h3>
                  <p className="text-foreground-secondary text-sm">Discover learning materials and helpful guides</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedOptions.includes('explore')
                    ? 'border-warning bg-warning'
                    : 'border-border'
                }`}>
                  {selectedOptions.includes('explore') && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={() => onComplete(selectedOptions)}
            className="w-full bg-gradient-primary text-white rounded-xl hover:shadow-glow"
            size="lg"
            data-testid="button-next"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
