import { Bell, Calendar, Activity, Rocket, TrendingUp, Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface HomeFeedProps {
  user: { firstName: string };
}

export function HomeFeed({ user }: HomeFeedProps) {
  const notifications = [
    {
      id: 1,
      type: 'info',
      title: 'New Connection Request',
      message: 'Sarah Chen wants to connect with you',
      time: '5m ago'
    },
    {
      id: 2,
      type: 'success',
      title: 'Profile Viewed',
      message: '10 people viewed your profile this week',
      time: '1h ago'
    },
    {
      id: 3,
      type: 'warning',
      title: 'Upcoming Event',
      message: 'Startup Mixer tomorrow at 6 PM',
      time: '2h ago'
    }
  ];

  const startups = [
    {
      id: 1,
      name: 'TechFlow AI',
      founder: 'Sarah Chen',
      avatar: 'SC',
      industry: 'Artificial Intelligence',
      stage: 'Series A',
      description: 'Building the future of AI-powered workflow automation for startups'
    },
    {
      id: 2,
      name: 'GreenTech Solutions',
      founder: 'Emily Watson',
      avatar: 'EW',
      industry: 'Sustainability',
      stage: 'Seed',
      description: 'Innovative solutions for carbon footprint reduction in businesses'
    },
    {
      id: 3,
      name: 'HealthHub',
      founder: 'David Kim',
      avatar: 'DK',
      industry: 'Healthcare',
      stage: 'MVP',
      description: 'Revolutionizing patient care with AI-driven health monitoring'
    }
  ];

  const stats = [
    { label: 'Connections', value: '127', icon: Users, color: 'primary' },
    { label: 'Profile Views', value: '856', icon: Activity, color: 'info' },
    { label: 'Messages', value: '24', icon: Rocket, color: 'success' },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-foreground-secondary mt-1">Here's what's happening today</p>
        </div>
        <div className="w-16 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
          <span className="text-white font-bold text-sm tracking-wide">connect</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <div key={index} className="glass-effect rounded-xl p-4 shadow-lg animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${
              stat.color === 'primary' ? 'bg-primary/20' :
              stat.color === 'info' ? 'bg-info/20' :
              'bg-success/20'
            }`}>
              <stat.icon className={`w-5 h-5 ${
                stat.color === 'primary' ? 'text-primary' :
                stat.color === 'info' ? 'text-info' :
                'text-success'
              }`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-foreground-secondary">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Notifications Section */}
      <div className="glass-effect rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Recent Notifications</h2>
          <Bell className="w-5 h-5 text-foreground-muted" />
        </div>
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-start space-x-4 p-4 rounded-xl border-l-4 ${
                notif.type === 'info' ? 'bg-info/10 border-info' :
                notif.type === 'success' ? 'bg-success/10 border-success' :
                'bg-warning/10 border-warning'
              }`}
              data-testid={`notification-${notif.id}`}
            >
              <div className={`w-2 h-2 rounded-full mt-2 shadow-lg ${
                notif.type === 'info' ? 'bg-info shadow-info/50' :
                notif.type === 'success' ? 'bg-success shadow-success/50' :
                'bg-warning shadow-warning/50'
              }`}></div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm">{notif.title}</h3>
                <p className="text-foreground-secondary text-sm mt-1">{notif.message}</p>
                <p className="text-foreground-muted text-xs mt-2">{notif.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Startups */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">Featured Startups</h2>
          <button className="text-sm text-primary hover:text-primary-dark font-semibold transition-colors" data-testid="button-see-all">
            See All
          </button>
        </div>
        <div className="space-y-4">
          {startups.map((startup, index) => (
            <div
              key={startup.id}
              className="glass-effect rounded-2xl p-5 shadow-lg hover-elevate cursor-pointer transition-all duration-200 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
              data-testid={`startup-card-${startup.id}`}
            >
              <div className="flex items-start space-x-4">
                <Avatar className="w-14 h-14 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-primary text-white font-bold">
                    {startup.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">{startup.name}</h3>
                  <p className="text-foreground-secondary text-sm">Founded by {startup.founder}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {startup.industry}
                    </span>
                    <span className="px-3 py-1 bg-success/10 text-success text-xs font-semibold rounded-full">
                      {startup.stage}
                    </span>
                  </div>
                  <p className="text-foreground-secondary text-sm mt-3 line-clamp-2">
                    {startup.description}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 px-4 py-2 bg-primary/10 text-primary rounded-xl font-semibold text-sm hover-elevate transition-all" data-testid={`button-connect-${startup.id}`}>
                  Connect
                </button>
                <button className="flex-1 px-4 py-2 glass-effect rounded-xl font-semibold text-sm hover-elevate transition-all" data-testid={`button-learn-more-${startup.id}`}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-effect rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <button className="p-4 bg-gradient-primary rounded-xl text-white font-semibold hover-elevate transition-all flex items-center justify-center gap-2" data-testid="button-quick-message">
            <Rocket className="w-5 h-5" />
            Start a Chat
          </button>
          <button className="p-4 glass-effect rounded-xl font-semibold hover-elevate transition-all flex items-center justify-center gap-2" data-testid="button-quick-event">
            <Calendar className="w-5 h-5" />
            View Events
          </button>
        </div>
      </div>
    </div>
  );
}
