import { Search, Filter, TrendingUp, Users, Rocket, MapPin, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

export function StartupsScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: startups = [], isLoading } = useQuery({
    queryKey: ['/api/startups', searchQuery],
    queryFn: async () => {
      const url = searchQuery ? `/api/startups?search=${encodeURIComponent(searchQuery)}` : '/api/startups';
      const response = await fetch(url);
      return response.json();
    },
  });

  const filters = [
    { id: 'all', name: 'All' },
    { id: 'ai', name: 'AI & ML' },
    { id: 'fintech', name: 'FinTech' },
    { id: 'health', name: 'Health' },
    { id: 'saas', name: 'SaaS' },
  ];

  const trendingStartups = startups.slice(0, 3);

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen pb-24">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-foreground-secondary">Loading startups...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-bold gradient-text">Discover Startups</h1>
        <p className="text-foreground-secondary mt-1">Find and connect with founders</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search startups..."
          className="w-full pl-12 pr-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          data-testid="input-search-startups"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className="px-4 py-2 glass-effect rounded-xl text-sm font-medium whitespace-nowrap hover-elevate transition-all"
            data-testid={`filter-${filter.id}`}
          >
            {filter.name}
          </button>
        ))}
      </div>

      {/* Trending Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Trending Startups</h2>
        </div>
        <div className="space-y-4">
          {trendingStartups.map((startup: any, index: number) => (
            <div
              key={startup.id}
              className="glass-effect rounded-2xl p-5 shadow-lg hover-elevate cursor-pointer transition-all animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`trending-startup-${startup.id}`}
            >
              <div className="flex items-start space-x-4">
                <Avatar className="w-16 h-16 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-primary text-white font-bold text-lg">
                    {startup.owner ? `${startup.owner.firstName[0]}${startup.owner.name.split(' ')[1]?.[0] || ''}` : startup.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-foreground text-lg">{startup.name}</h3>
                      <p className="text-sm text-foreground-secondary">Founded by {startup.owner?.name || 'Unknown'}</p>
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {startup.stage}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-3 text-xs text-foreground-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {startup.location || 'Remote'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {startup.teamSize || 0} team
                    </span>
                  </div>

                  <span className="inline-block px-3 py-1 bg-info/10 text-info text-xs font-semibold rounded-full mb-3">
                    {startup.industry}
                  </span>

                  <p className="text-foreground-secondary text-sm mb-3">
                    {startup.description}
                  </p>

                  {startup.lookingFor && startup.lookingFor.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap mb-4">
                      <span className="text-xs text-foreground-muted">Looking for:</span>
                      {startup.lookingFor.map((item: string, i: number) => (
                        <span key={i} className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-primary/10 text-primary rounded-xl font-semibold text-sm hover-elevate transition-all" data-testid={`button-connect-${startup.id}`}>
                      Connect
                    </button>
                    <button className="flex-1 px-4 py-2 glass-effect rounded-xl font-semibold text-sm hover-elevate transition-all" data-testid={`button-view-${startup.id}`}>
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Startups */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">All Startups</h2>
        <div className="grid gap-4">
          {startups.map((startup: any, index: number) => (
            <div
              key={startup.id}
              className="p-4 glass-effect rounded-xl hover-elevate cursor-pointer transition-all animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
              data-testid={`startup-${startup.id}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="w-12 h-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-primary text-white font-bold">
                    {startup.owner ? `${startup.owner.firstName[0]}${startup.owner.name.split(' ')[1]?.[0] || ''}` : startup.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{startup.name}</h3>
                  <p className="text-xs text-foreground-secondary">{startup.owner?.name || 'Unknown'} • {startup.industry}</p>
                </div>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                  {startup.stage}
                </span>
              </div>
              <p className="text-sm text-foreground-secondary line-clamp-2 mb-2">
                {startup.description}
              </p>
              <div className="flex items-center gap-3 text-xs text-foreground-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {startup.location || 'Remote'}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {startup.teamSize || 0}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="glass-effect rounded-2xl p-6 bg-gradient-success">
        <div className="flex items-start gap-4 text-white">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">List Your Startup</h3>
            <p className="text-white/90 text-sm mb-4">
              Get discovered by investors, co-founders, and potential team members
            </p>
            <button className="px-6 py-2 bg-white text-success rounded-xl font-semibold hover-elevate transition-all" data-testid="button-list-startup">
              Add Your Startup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
