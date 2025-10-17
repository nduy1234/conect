import { BookOpen, Clock, TrendingUp, Video, FileText, Lightbulb, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

export function ResourcesScreen() {
  const { data: resources = [], isLoading } = useQuery({
    queryKey: ['/api/resources'],
  });

  const categories = [
    { id: 'guides', name: 'Guides', icon: BookOpen, count: resources.filter((r: any) => r.category === 'guides').length, color: 'primary' },
    { id: 'articles', name: 'Articles', icon: FileText, count: resources.filter((r: any) => r.category === 'articles').length, color: 'info' },
    { id: 'videos', name: 'Videos', icon: Video, count: resources.filter((r: any) => r.category === 'videos').length, color: 'warning' },
    { id: 'tools', name: 'Tools', icon: Lightbulb, count: resources.filter((r: any) => r.category === 'tools').length, color: 'success' },
  ];

  const getThumbnailClass = (index: number) => {
    const classes = ['gradient-primary', 'gradient-success', 'gradient-info', 'gradient-warning'];
    return classes[index % classes.length];
  };

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen pb-24">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-foreground-secondary">Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 pb-24">
      <div>
        <h1 className="text-2xl font-bold gradient-text">Resources</h1>
        <p className="text-foreground-secondary mt-1">Learn and grow your startup</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 gap-3">
        {categories.map((category) => (
          <div
            key={category.id}
            className="p-4 glass-effect rounded-xl hover-elevate cursor-pointer transition-all"
            data-testid={`category-${category.id}`}
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
              category.color === 'primary' ? 'bg-primary/20' :
              category.color === 'info' ? 'bg-info/20' :
              category.color === 'warning' ? 'bg-warning/20' :
              'bg-success/20'
            }`}>
              <category.icon className={`w-6 h-6 ${
                category.color === 'primary' ? 'text-primary' :
                category.color === 'info' ? 'text-info' :
                category.color === 'warning' ? 'text-warning' :
                'text-success'
              }`} />
            </div>
            <h3 className="font-bold text-foreground">{category.name}</h3>
            <p className="text-sm text-foreground-secondary">{category.count} resources</p>
          </div>
        ))}
      </div>

      {/* Featured Resources */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Featured Resources</h2>
        <div className="space-y-4">
          {resources.filter((r: any) => r.featured).map((resource: any, index: number) => (
            <div
              key={resource.id}
              className="glass-effect rounded-2xl overflow-hidden hover-elevate cursor-pointer transition-all animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`resource-${resource.id}`}
            >
              <div className={`h-32 bg-${getThumbnailClass(index)} flex items-center justify-center`}>
                <BookOpen className="w-12 h-12 text-white opacity-50" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {resource.category}
                  </span>
                  <span className="flex items-center text-xs text-foreground-muted">
                    <Clock className="w-3 h-3 mr-1" />
                    {resource.readTime} min read
                  </span>
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{resource.title}</h3>
                <p className="text-sm text-foreground-secondary">By {resource.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Resources */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">All Resources</h2>
          <button className="text-sm text-primary hover:text-primary-dark font-semibold transition-colors">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {resources.map((resource: any, index: number) => (
            <div
              key={resource.id}
              className="p-4 glass-effect rounded-xl hover-elevate cursor-pointer transition-all flex items-center gap-4 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
              data-testid={`resource-item-${resource.id}`}
            >
              <div className={`w-16 h-16 rounded-lg bg-${getThumbnailClass(index)} flex items-center justify-center flex-shrink-0`}>
                <BookOpen className="w-8 h-8 text-white opacity-70" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">{resource.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-foreground-secondary">{resource.author}</span>
                  <span className="text-xs text-foreground-muted flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {resource.readTime} min
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div className="glass-effect rounded-2xl p-6 bg-gradient-primary">
        <div className="flex items-start gap-4 text-white">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Daily Startup Tip</h3>
            <p className="text-white/90 text-sm">
              Focus on solving one problem really well before expanding. The best startups are built on a single, powerful insight.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
