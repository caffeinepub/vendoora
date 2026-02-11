import { Play } from 'lucide-react';
import SectionShell from './SectionShell';

export default function VibeReelsTray() {
  // Mock reels data
  const mockReels = [
    { id: 1, thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=700&fit=crop', vendor: 'Elegant Venues' },
    { id: 2, thumbnail: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=700&fit=crop', vendor: 'Royal Catering' },
    { id: 3, thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=700&fit=crop', vendor: 'Dream Decor' },
    { id: 4, thumbnail: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400&h=700&fit=crop', vendor: 'Sound Masters' },
    { id: 5, thumbnail: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=700&fit=crop', vendor: 'Light Magic' },
  ];

  return (
    <section className="py-12 md:py-16">
      <SectionShell>
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">Vibe Reels</h2>
          <p className="text-muted-foreground">See our vendors in action</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {mockReels.map((reel) => (
            <div
              key={reel.id}
              className="relative flex-shrink-0 w-32 h-56 md:w-40 md:h-72 rounded-[2rem] overflow-hidden border-holographic group cursor-pointer hover-holographic"
            >
              <img
                src={reel.thumbnail}
                alt={reel.vendor}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-6 w-6 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-xs font-medium line-clamp-2">{reel.vendor}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
