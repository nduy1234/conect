import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

type AuthScreenType = 'signin' | 'signup' | 'forgot-password' | 'reset-success';

interface AuthScreenProps {
  onAuthSuccess: (user: { id: string; name: string; firstName: string; email: string }) => void;
  onScreenChange: (screen: AuthScreenType) => void;
}

export function AuthScreen({ onAuthSuccess, onScreenChange }: AuthScreenProps) {
  const [screen, setScreen] = useState<AuthScreenType>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    resetEmail: ''
  });
  const { toast } = useToast();

  const registerMutation = useMutation({
    mutationFn: async (data: { email: string; password: string; name: string }) => {
      const firstName = data.name.split(' ')[0];
      return await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ ...data, firstName })
      });
    },
    onSuccess: (user) => {
      onAuthSuccess(user);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive"
      });
    }
  });

  const loginMutation = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      return await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    onSuccess: (user) => {
      onAuthSuccess(user);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Invalid credentials",
        variant: "destructive"
      });
    }
  });

  const socialAuthMutation = useMutation({
    mutationFn: async (provider: 'google' | 'apple') => {
      const name = provider === 'google' ? 'Google User' : 'Apple User';
      const email = `user@${provider}.com`;
      return await apiRequest('/api/auth/social', {
        method: 'POST',
        body: JSON.stringify({ provider, name, email })
      });
    },
    onSuccess: (user) => {
      onAuthSuccess(user);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Social authentication failed",
        variant: "destructive"
      });
    }
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email })
      });
    },
    onSuccess: () => {
      setScreen('reset-success');
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send reset email",
        variant: "destructive"
      });
    }
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (screen === 'signup') {
      registerMutation.mutate({
        email: formData.email,
        password: formData.password,
        name: formData.name
      });
    } else {
      loginMutation.mutate({
        email: formData.email,
        password: formData.password
      });
    }
  };

  const handleSocialAuth = (provider: 'google' | 'apple') => {
    socialAuthMutation.mutate(provider);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    forgotPasswordMutation.mutate(formData.resetEmail);
  };

  const isLoading = registerMutation.isPending || loginMutation.isPending || socialAuthMutation.isPending || forgotPasswordMutation.isPending;

  if (screen === 'reset-success') {
    return (
      <div className="mobile-container">
        <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="glass-effect rounded-3xl shadow-success p-8 text-center animate-scale-in">
              <div className="w-20 h-16 bg-gradient-success rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-success">
                <span className="text-white font-bold text-lg tracking-wide">connect</span>
              </div>
              <h1 className="text-3xl font-bold text-success mb-4">
                Check Your Email
              </h1>
              <p className="text-foreground-secondary mb-8">
                We've sent password reset instructions to<br />
                <span className="font-semibold text-foreground">{formData.resetEmail}</span>
              </p>
              <Button
                onClick={() => setScreen('signin')}
                className="w-full bg-gradient-primary text-white rounded-xl hover:shadow-glow"
                size="lg"
                data-testid="button-back-to-signin"
              >
                Back to Sign In
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'forgot-password') {
    return (
      <div className="mobile-container">
        <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="glass-effect rounded-3xl shadow-xl p-8 animate-fade-in">
              <div className="text-center mb-8">
                <div className="w-20 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                  <span className="text-white font-bold text-lg tracking-wide">connect</span>
                </div>
                <h1 className="text-3xl font-bold gradient-text mb-2">
                  Reset Password
                </h1>
                <p className="text-foreground-secondary">
                  Enter your email to receive reset instructions
                </p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
                    <input
                      type="email"
                      value={formData.resetEmail}
                      onChange={(e) => handleInputChange('resetEmail', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                      placeholder="Enter your email address"
                      required
                      data-testid="input-reset-email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-primary text-white rounded-xl hover:shadow-glow"
                  size="lg"
                  data-testid="button-send-reset"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Sending Reset Link...
                    </span>
                  ) : 'Send Reset Link'}
                </Button>

                <button
                  type="button"
                  onClick={() => setScreen('signin')}
                  className="w-full flex items-center justify-center text-foreground-secondary hover:text-foreground font-medium transition-colors"
                  data-testid="button-back"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Sign In
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-container">
      <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="glass-effect rounded-3xl shadow-xl p-8 animate-fade-in">
            <div className="text-center mb-8">
              <div className="w-20 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                <span className="text-white font-bold text-lg tracking-wide">connect</span>
              </div>
              <h1 className="text-3xl font-bold gradient-text mb-2">
                {screen === 'signup' ? "Let's connect!" : 'Welcome Back'}
              </h1>
              <p className="text-foreground-secondary">
                {screen === 'signup' ? 'Join our community today' : 'Sign in to your account'}
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
              {screen === 'signup' && (
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                    placeholder="Enter your full name"
                    required
                    data-testid="input-name"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                    placeholder="Enter your email"
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full pl-12 pr-12 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                    placeholder="Enter your password"
                    required
                    data-testid="input-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors"
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {screen === 'signin' && (
                  <div className="text-right mt-2">
                    <button
                      type="button"
                      onClick={() => setScreen('forgot-password')}
                      className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
                      data-testid="button-forgot-password"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-primary text-white rounded-xl hover:shadow-glow"
                size="lg"
                data-testid="button-submit"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    {screen === 'signup' ? 'Creating Account...' : 'Signing In...'}
                  </span>
                ) : screen === 'signup' ? 'Create Account' : 'Sign In'}
              </Button>

              {screen === 'signup' && (
                <>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 glass-effect text-foreground-muted font-medium">Or continue with</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      type="button"
                      onClick={() => handleSocialAuth('google')}
                      disabled={isLoading}
                      variant="outline"
                      className="w-full glass-effect rounded-xl"
                      size="lg"
                      data-testid="button-google"
                    >
                      <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Continue with Google
                    </Button>

                    <Button
                      type="button"
                      onClick={() => handleSocialAuth('apple')}
                      disabled={isLoading}
                      className="w-full bg-foreground hover:bg-foreground-secondary text-background rounded-xl"
                      size="lg"
                      data-testid="button-apple"
                    >
                      <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                      </svg>
                      Continue with Apple
                    </Button>
                  </div>
                </>
              )}
            </form>

            <div className="mt-8 text-center">
              <p className="text-foreground-secondary">
                {screen === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => setScreen(screen === 'signup' ? 'signin' : 'signup')}
                  className="text-primary hover:text-primary-dark font-semibold transition-colors"
                  data-testid="button-toggle-mode"
                >
                  {screen === 'signup' ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
