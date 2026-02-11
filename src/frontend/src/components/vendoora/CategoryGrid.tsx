import { Category } from '../../data/vendooraMockData';
import { Button } from '@/components/ui/button';

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
      {categories.map((category) => {
        return (
          <div
            key={category.id}
            className="border-holographic relative flex flex-col items-center gap-3 p-5 md:p-6 rounded-[2rem] backdrop-blur-sm hover-holographic transition-all duration-300 group aspect-square"
          >
            <div className="flex-1 flex items-center justify-center">
              <img
                src={category.iconPath}
                alt={category.label}
                className="w-14 h-14 md:w-20 md:h-20 object-contain opacity-90 group-hover:opacity-100 transition-all duration-300 icon-3d-hover"
              />
            </div>
            <span className="text-xs md:text-sm font-medium text-center leading-tight mb-1">
              {category.label}
            </span>
            <Button
              size="sm"
              variant="outline"
              className="h-7 px-4 text-xs rounded-full glass-morphic border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              Explore
            </Button>
          </div>
        );
      })}
    </div>
  );
}
