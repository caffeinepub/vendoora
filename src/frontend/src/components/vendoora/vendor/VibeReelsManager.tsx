import { Plus, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function VibeReelsManager() {
  // Mock reels
  const mockReels = [
    { id: 1, thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=700&fit=crop', title: 'Wedding Setup' },
    { id: 2, thumbnail: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=700&fit=crop', title: 'Catering Service' },
    { id: 3, thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=700&fit=crop', title: 'Decor Showcase' },
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-heading font-bold">Vibe Reels Manager</h2>
          <p className="text-sm text-muted-foreground mt-1">Showcase your work with 15-second videos</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Reel
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {mockReels.map((reel) => (
          <Card key={reel.id} className="glass-heavy border-primary/20 overflow-hidden group cursor-pointer hover-holographic">
            <CardContent className="p-0">
              <div className="relative aspect-[9/16]">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-5 w-5 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-white text-xs font-medium line-clamp-2">{reel.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
